package com.translate.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.translate.dto.TranslationResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.io.File;
import java.util.*;

/**
 * 翻译服务
 * 基于本地提取的词典进行逐词翻译
 */
@Slf4j
@Service
public class TranslationService {

    private Map<String, List<String>> mn2zh = new HashMap<>();
    private Map<String, List<String>> zh2mn = new HashMap<>();

    @PostConstruct
    public void init() {
        log.info("翻译服务已初始化，加载本地词典...");
        try {
            ObjectMapper mapper = new ObjectMapper();
            File mn2zhFile = new File("mn2zh.json");
            if (mn2zhFile.exists()) {
                mn2zh = mapper.readValue(mn2zhFile, new TypeReference<Map<String, List<String>>>(){});
                log.info("成功加载蒙汉词典，共 {} 条", mn2zh.size());
            } else {
                log.warn("未找到 mn2zh.json");
            }
            
            File zh2mnFile = new File("zh2mn.json");
            if (zh2mnFile.exists()) {
                zh2mn = mapper.readValue(zh2mnFile, new TypeReference<Map<String, List<String>>>(){});
                log.info("成功加载汉蒙词典，共 {} 条", zh2mn.size());
            } else {
                log.warn("未找到 zh2mn.json");
            }
        } catch (Exception e) {
            log.error("加载词典失败: {}", e.getMessage());
        }
    }
    
    @PreDestroy
    public void destroy() {
        log.info("翻译服务已销毁");
    }

    /**
     * 翻译文本
     * @param text 待翻译文本
     * @param sourceLang 源语言：mn(蒙古语) 或 zh(中文)
     * @param targetLang 目标语言：mn(蒙古语) 或 zh(中文)
     * @return 翻译结果
     */
    public TranslationResponse translate(String text, String sourceLang, String targetLang) {
        // 参数验证
        if (text == null || text.trim().isEmpty()) {
            return TranslationResponse.error("待翻译文本不能为空");
        }
        
        if (sourceLang == null || sourceLang.trim().isEmpty()) {
            return TranslationResponse.error("源语言不能为空");
        }
        
        if (targetLang == null || targetLang.trim().isEmpty()) {
            return TranslationResponse.error("目标语言不能为空");
        }
        
        // 如果源语言和目标语言相同，直接返回原文
        if (sourceLang.equals(targetLang)) {
            return TranslationResponse.success(text, text, sourceLang, targetLang);
        }
        
        StringBuilder translated = new StringBuilder();

        try {
            if ("mn".equals(sourceLang) && "zh".equals(targetLang)) {
                // 蒙古语 -> 中文 (按空格分词)
                String[] words = text.split("(?<=\\s)|(?=\\s)");
                for (String word : words) {
                    if (word.trim().isEmpty()) {
                        translated.append(word);
                        continue;
                    }
                    String cleanWord = word.replaceAll("[^\\u1800-\\u18AF]", "");
                    if (cleanWord.length() > 0 && mn2zh.containsKey(cleanWord)) {
                        translated.append(mn2zh.get(cleanWord).get(0));
                    } else {
                        translated.append(word); // 保留原文
                    }
                }
            } else if ("zh".equals(sourceLang) && "mn".equals(targetLang)) {
                // 中文 -> 蒙古语 (最大前向匹配 + 简单的SOV语序润色)
                List<String> translatedWords = new ArrayList<>();
                int i = 0;
                while (i < text.length()) {
                    boolean matched = false;
                    for (int len = Math.min(10, text.length() - i); len > 0; len--) {
                        String sub = text.substring(i, i + len);
                        if (zh2mn.containsKey(sub)) {
                            // 为了区分动词，可以在这里简单硬编码一些常见中文动词
                            String translatedMn = zh2mn.get(sub).get(0);
                            translatedWords.add(sub + "::" + translatedMn);
                            i += len;
                            matched = true;
                            break;
                        }
                    }
                    if (!matched) {
                        translatedWords.add(text.charAt(i) + "::" + text.charAt(i));
                        i++;
                    }
                }
                
                // SOV 润色：尝试将常见动词移到句末
                List<String> verbs = Arrays.asList("是", "有", "在", "去", "吃", "喝", "看", "听", "写", "喜欢", "爱", "做");
                List<String> finalMnWords = new ArrayList<>();
                List<String> currentVerbs = new ArrayList<>();
                
                for (String item : translatedWords) {
                    String[] parts = item.split("::", 2);
                    if (parts.length == 2) {
                        String zhWord = parts[0];
                        String mnWord = parts[1];
                        if (verbs.contains(zhWord)) {
                            currentVerbs.add(mnWord);
                        } else {
                            if (zhWord.matches(".*[。！？.!?,，].*")) {
                                // 遇到标点符号，先把积攒的动词放上去
                                finalMnWords.addAll(currentVerbs);
                                currentVerbs.clear();
                            }
                            finalMnWords.add(mnWord);
                        }
                    }
                }
                finalMnWords.addAll(currentVerbs);
                
                for (String word : finalMnWords) {
                    translated.append(word).append(" ");
                }
            } else {
                 return TranslationResponse.error("不支持的语言组合");
            }
            
            log.info("翻译完成: {}", translated.toString().trim());
            return TranslationResponse.success(text, translated.toString().trim(), sourceLang, targetLang);
        } catch (Exception e) {
            log.error("翻译异常: {}", e.getMessage());
            return TranslationResponse.error("翻译失败，请稍后重试");
        }
    }
}

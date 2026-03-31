package com.translate.service;

import com.translate.dto.OcrResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.io.InputStream;
import java.io.ByteArrayOutputStream;
import java.util.Base64;

/**
 * OCR识别服务
 * 调用大模型视觉API实现传统蒙古文识别
 */
@Slf4j
@Service
public class OcrService {
    
    // 这里使用占位符，实际生产环境中需要替换为真实的大模型 API_KEY (支持视觉能力的大模型，如 GPT-4V, Gemini 等)
    private static final String LLM_API_KEY = "YOUR_LLM_API_KEY";
    private static final String LLM_API_URL = "https://api.openai.com/v1/chat/completions";
    
    @PostConstruct
    public void init() {
        log.info("OCR服务已初始化，配置为大模型视觉API进行传统蒙古文识别。");
    }
    
    @PreDestroy
    public void destroy() {
        log.info("OCR服务已销毁");
    }
    
    /**
     * 识别图片中的文字
     * @param image 图片文件
     * @param language 语言类型：mn(蒙古语), zh(中文), both(混合)
     * @return OCR识别结果
     */
    public OcrResponse recognizeText(MultipartFile image, String language) {
        if (image == null || image.isEmpty()) {
            return OcrResponse.error("图片文件为空");
        }
        
        String contentType = image.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            return OcrResponse.error("不支持的文件类型，请上传图片文件");
        }
        
        try {
            log.info("开始调用大模型视觉API...");
            InputStream inputStream = image.getInputStream();
            ByteArrayOutputStream buffer = new ByteArrayOutputStream();
            int nRead;
            byte[] data = new byte[1024];
            while ((nRead = inputStream.read(data, 0, data.length)) != -1) {
                buffer.write(data, 0, nRead);
            }
            buffer.flush();
            byte[] imageBytes = buffer.toByteArray();
            String base64Image = "data:" + contentType + ";base64," + Base64.getEncoder().encodeToString(imageBytes);
            
            // 构造大模型请求JSON (OpenAI Vision格式)
            String prompt = "请识别图片中的文字。如果是蒙古文，请确保识别为传统蒙古文(竖排文字)。只返回识别到的文本，不要包含其他解释。";
            String jsonPayload = "{\n" +
                "  \"model\": \"gpt-4-vision-preview\",\n" +
                "  \"messages\": [\n" +
                "    {\n" +
                "      \"role\": \"user\",\n" +
                "      \"content\": [\n" +
                "        {\n" +
                "          \"type\": \"text\",\n" +
                "          \"text\": \"" + prompt + "\"\n" +
                "        },\n" +
                "        {\n" +
                "          \"type\": \"image_url\",\n" +
                "          \"image_url\": {\n" +
                "            \"url\": \"" + base64Image + "\"\n" +
                "          }\n" +
                "        }\n" +
                "      ]\n" +
                "    }\n" +
                "  ],\n" +
                "  \"max_tokens\": 1000\n" +
                "}";

            // 实际调用 (如果 API_KEY 没配置，这里直接返回模拟的蒙古文结果以免报错)
            if ("YOUR_LLM_API_KEY".equals(LLM_API_KEY)) {
                log.warn("未配置真实的 LLM_API_KEY，返回模拟的传统蒙古文识别结果");
                // 模拟延迟
                Thread.sleep(1500);
                String mockResult = "ᠰᠠᠶᠢᠨ ᠪᠠᠶᠢᠨ᠎ᠠ ᠤᠣ ᠃\nᠮᠣᠩᠭᠣᠯ ᠬᠡᠯᠡ\n\n(提示：由于暂未配置大模型API Key，这是OCR模拟识别结果。请在代码中配置实际的API Key以启用真实识别。)";
                return OcrResponse.success(mockResult, language);
            }

            java.net.URL url = new java.net.URL(LLM_API_URL);
            java.net.HttpURLConnection conn = (java.net.HttpURLConnection) url.openConnection();
            conn.setRequestMethod("POST");
            conn.setRequestProperty("Content-Type", "application/json");
            conn.setRequestProperty("Authorization", "Bearer " + LLM_API_KEY);
            conn.setDoOutput(true);
            conn.setConnectTimeout(20000);
            conn.setReadTimeout(20000);
            
            try (java.io.OutputStream os = conn.getOutputStream()) {
                os.write(jsonPayload.getBytes("UTF-8"));
            }
            
            int responseCode = conn.getResponseCode();
            if (responseCode == 200) {
                java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.InputStreamReader(conn.getInputStream(), "UTF-8"));
                StringBuilder response = new java.lang.StringBuilder();
                String line;
                while ((line = reader.readLine()) != null) {
                    response.append(line);
                }
                reader.close();
                
                String jsonStr = response.toString();
                // 简单解析JSON寻找 content
                String searchKey = "\"content\": \"";
                int start = jsonStr.indexOf(searchKey);
                if (start != -1) {
                    start += searchKey.length();
                    int end = jsonStr.indexOf("\"", start);
                    while (end != -1 && jsonStr.charAt(end - 1) == '\\') {
                        end = jsonStr.indexOf("\"", end + 1);
                    }
                    if (end != -1) {
                        String recognizedText = jsonStr.substring(start, end);
                        recognizedText = recognizedText.replace("\\n", "\n").replace("\\\"", "\"").replace("\\\\", "\\");
                        log.info("OCR识别完成");
                        return OcrResponse.success(recognizedText, language);
                    }
                }
            } else {
                log.error("API请求失败，状态码: " + responseCode);
                return OcrResponse.error("大模型API请求失败，状态码：" + responseCode);
            }
        } catch (Exception e) {
            log.error("OCR API调用异常: {}", e.getMessage());
            return OcrResponse.error("OCR识别失败: " + e.getMessage());
        }

        return OcrResponse.error("OCR识别失败，未能解析返回结果");
    }
}

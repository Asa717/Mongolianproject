package com.translate.service.model;

import com.translate.service.model.impl.ExampleTranslationModel;
import lombok.extern.slf4j.Slf4j;

/**
 * 翻译模型工厂类
 * 根据模型类型创建对应的模型实例
 * 
 * 使用方式：
 * 1. 实现具体的模型类（继承AbstractTranslationModel）
 * 2. 在此工厂类中注册模型类型和创建逻辑
 * 3. 通过createModel方法创建模型实例
 */
@Slf4j
public class TranslationModelFactory {
    
    /**
     * 创建翻译模型实例
     * 
     * @param modelType 模型类型，例如：onnx, tensorflow, pytorch, paddle等
     * @param config 模型配置（JSON格式字符串，可选）
     * @return 模型实例，如果类型不支持则返回null
     */
    public static TranslationModel createModel(String modelType, String config) {
        if (modelType == null || modelType.trim().isEmpty()) {
            log.warn("模型类型为空，使用默认类型");
            modelType = "default";
        }
        
        log.info("创建翻译模型实例，类型: {}", modelType);
        
        try {
            switch (modelType.toLowerCase()) {
                case "default":
                case "example":
                    return new ExampleTranslationModel();
                default:
                    log.warn("未知的模型类型: {}，返回null", modelType);
                    return null;
            }
        } catch (Exception e) {
            log.error("创建翻译模型实例失败: {}", e.getMessage(), e);
            return null;
        }
    }
    
    /**
     * 检查模型类型是否支持
     * @param modelType 模型类型
     * @return 是否支持
     */
    public static boolean isModelTypeSupported(String modelType) {
        if (modelType == null) return false;
        return java.util.Arrays.asList("default", "example").contains(modelType.toLowerCase());
    }
}


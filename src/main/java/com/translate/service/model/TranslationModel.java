package com.translate.service.model;

/**
 * 翻译模型接口
 * 用于预留本地翻译模型的位置，支持后续集成各种翻译模型
 * 如：Transformer模型、ONNX模型、TensorFlow模型等
 */
public interface TranslationModel {
    
    /**
     * 初始化模型
     * @param modelPath 模型文件路径
     * @return 是否初始化成功
     */
    boolean initialize(String modelPath);
    
    /**
     * 执行翻译
     * @param text 待翻译文本
     * @param sourceLang 源语言代码（mn/zh）
     * @param targetLang 目标语言代码（mn/zh）
     * @return 翻译结果
     */
    String translate(String text, String sourceLang, String targetLang);
    
    /**
     * 检查模型是否已加载
     * @return 是否已加载
     */
    boolean isLoaded();
    
    /**
     * 释放模型资源
     */
    void release();
}


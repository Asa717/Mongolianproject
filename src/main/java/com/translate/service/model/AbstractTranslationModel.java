package com.translate.service.model;

import lombok.extern.slf4j.Slf4j;

import java.io.File;

/**
 * 翻译模型抽象基类
 * 
 * 所有具体的翻译模型实现类都应该继承此类
 * 此类提供了基础的模型管理功能，子类只需实现具体的模型加载和推理逻辑
 * 
 * 实现步骤：
 * 1. 继承此类
 * 2. 实现initialize()方法 - 加载模型文件
 * 3. 实现translate()方法 - 执行翻译推理
 * 4. 实现release()方法 - 释放资源
 * 5. 在TranslationModelFactory中注册模型类型
 * 
 * 示例模型类型：
 * - ONNX模型
 * - TensorFlow模型
 * - PyTorch模型（通过DJL）
 * - PaddlePaddle模型
 */
@Slf4j
public abstract class AbstractTranslationModel implements TranslationModel {
    
    protected boolean loaded = false;
    protected String modelPath;
    protected String modelConfig; // 额外配置信息
    
    /**
     * 初始化模型
     * 子类必须实现此方法来完成具体的模型加载
     * 
     * @param modelPath 模型文件路径（目录或文件）
     * @return 是否初始化成功
     */
    @Override
    public boolean initialize(String modelPath) {
        this.modelPath = modelPath;
        
        // 基础验证
        if (modelPath == null || modelPath.trim().isEmpty()) {
            log.error("模型路径为空");
            return false;
        }
        
        File modelFile = new File(modelPath);
        if (!modelFile.exists()) {
            log.error("模型路径不存在: {}", modelPath);
            return false;
        }
        
        try {
            log.info("开始初始化翻译模型，路径: {}", modelPath);
            
            // 调用子类的具体实现
            boolean success = doInitialize(modelPath);
            
            if (success) {
                loaded = true;
                log.info("翻译模型初始化成功");
            } else {
                log.error("翻译模型初始化失败");
                loaded = false;
            }
            
            return success;
            
        } catch (Exception e) {
            log.error("翻译模型初始化异常: {}", e.getMessage(), e);
            loaded = false;
            return false;
        }
    }
    
    /**
     * 子类需要实现的具体初始化逻辑
     * @param modelPath 模型路径
     * @return 是否成功
     */
    protected abstract boolean doInitialize(String modelPath) throws Exception;
    
    /**
     * 执行翻译
     * 子类必须实现此方法来完成具体的翻译推理
     * 
     * @param text 待翻译文本
     * @param sourceLang 源语言代码（mn/zh）
     * @param targetLang 目标语言代码（mn/zh）
     * @return 翻译结果
     */
    @Override
    public String translate(String text, String sourceLang, String targetLang) {
        // 状态检查
        if (!loaded) {
            throw new IllegalStateException("模型未初始化，请先调用initialize()方法");
        }
        
        // 参数验证
        if (text == null || text.trim().isEmpty()) {
            throw new IllegalArgumentException("待翻译文本不能为空");
        }
        
        if (sourceLang == null || sourceLang.trim().isEmpty()) {
            throw new IllegalArgumentException("源语言不能为空");
        }
        
        if (targetLang == null || targetLang.trim().isEmpty()) {
            throw new IllegalArgumentException("目标语言不能为空");
        }
        
        try {
            log.debug("执行翻译: {} -> {}, 文本: {}", sourceLang, targetLang, text);
            
            // 调用子类的具体实现
            String result = doTranslate(text, sourceLang, targetLang);
            
            if (result == null) {
                log.warn("模型返回空结果");
                return "";
            }
            
            return result;
            
        } catch (Exception e) {
            log.error("翻译推理异常: {}", e.getMessage(), e);
            throw new RuntimeException("翻译失败: " + e.getMessage(), e);
        }
    }
    
    /**
     * 子类需要实现的具体翻译逻辑
     * @param text 待翻译文本
     * @param sourceLang 源语言
     * @param targetLang 目标语言
     * @return 翻译结果
     */
    protected abstract String doTranslate(String text, String sourceLang, String targetLang) throws Exception;
    
    /**
     * 检查模型是否已加载
     */
    @Override
    public boolean isLoaded() {
        return loaded;
    }
    
    /**
     * 释放模型资源
     * 子类可以重写此方法来释放特定的资源
     */
    @Override
    public void release() {
        if (!loaded) {
            return;
        }
        
        try {
            log.info("开始释放翻译模型资源");
            
            // 调用子类的具体实现
            doRelease();
            
            loaded = false;
            log.info("翻译模型资源释放完成");
            
        } catch (Exception e) {
            log.error("释放翻译模型资源异常: {}", e.getMessage(), e);
        }
    }
    
    /**
     * 子类可以重写此方法来实现具体的资源释放逻辑
     */
    protected void doRelease() throws Exception {
        // 默认实现为空，子类可以重写
    }
    
    /**
     * 设置模型配置
     * @param config 配置信息（JSON格式字符串）
     */
    public void setModelConfig(String config) {
        this.modelConfig = config;
    }
    
    /**
     * 获取模型路径
     */
    public String getModelPath() {
        return modelPath;
    }
}


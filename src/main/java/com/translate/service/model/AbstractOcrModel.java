package com.translate.service.model;

import lombok.extern.slf4j.Slf4j;

import java.awt.image.BufferedImage;
import java.io.File;

/**
 * OCR模型抽象基类
 * 
 * 所有具体的OCR模型实现类都应该继承此类
 * 此类提供了基础的模型管理功能，子类只需实现具体的模型加载和推理逻辑
 * 
 * 实现步骤：
 * 1. 继承此类
 * 2. 实现doInitialize()方法 - 加载模型文件
 * 3. 实现doRecognize()方法 - 执行OCR识别推理
 * 4. 实现doRelease()方法（可选）- 释放资源
 * 5. 在OcrModelFactory中注册模型类型
 * 
 * 示例模型类型：
 * - PaddleOCR
 * - EasyOCR
 * - TrOCR
 * - ONNX OCR模型
 */
@Slf4j
public abstract class AbstractOcrModel implements OcrModel {
    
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
            log.info("开始初始化OCR模型，路径: {}", modelPath);
            
            // 调用子类的具体实现
            boolean success = doInitialize(modelPath);
            
            if (success) {
                loaded = true;
                log.info("OCR模型初始化成功");
            } else {
                log.error("OCR模型初始化失败");
                loaded = false;
            }
            
            return success;
            
        } catch (Exception e) {
            log.error("OCR模型初始化异常: {}", e.getMessage(), e);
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
     * 识别图片中的文字
     * 子类必须实现此方法来完成具体的OCR识别推理
     * 
     * @param image 图片对象
     * @param language 语言类型（mn/zh/both）
     * @return 识别出的文字
     */
    @Override
    public String recognize(BufferedImage image, String language) {
        // 状态检查
        if (!loaded) {
            throw new IllegalStateException("模型未初始化，请先调用initialize()方法");
        }
        
        // 参数验证
        if (image == null) {
            throw new IllegalArgumentException("图片对象不能为空");
        }
        
        if (language == null || language.trim().isEmpty()) {
            language = "both"; // 默认混合语言
        }
        
        try {
            log.debug("执行OCR识别，语言: {}, 图片尺寸: {}x{}", 
                    language, image.getWidth(), image.getHeight());
            
            // 调用子类的具体实现
            String result = doRecognize(image, language);
            
            if (result == null) {
                log.warn("模型返回空结果");
                return "";
            }
            
            return result;
            
        } catch (Exception e) {
            log.error("OCR识别推理异常: {}", e.getMessage(), e);
            throw new RuntimeException("OCR识别失败: " + e.getMessage(), e);
        }
    }
    
    /**
     * 子类需要实现的具体识别逻辑
     * @param image 图片对象
     * @param language 语言类型
     * @return 识别结果
     */
    protected abstract String doRecognize(BufferedImage image, String language) throws Exception;
    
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
            log.info("开始释放OCR模型资源");
            
            // 调用子类的具体实现
            doRelease();
            
            loaded = false;
            log.info("OCR模型资源释放完成");
            
        } catch (Exception e) {
            log.error("释放OCR模型资源异常: {}", e.getMessage(), e);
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


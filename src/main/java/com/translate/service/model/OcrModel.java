package com.translate.service.model;

import java.awt.image.BufferedImage;

/**
 * OCR模型接口
 * 用于预留本地OCR模型的位置，支持后续集成各种OCR模型
 * 如：PaddleOCR、EasyOCR、TrOCR等深度学习模型
 */
public interface OcrModel {
    
    /**
     * 初始化模型
     * @param modelPath 模型文件路径
     * @return 是否初始化成功
     */
    boolean initialize(String modelPath);
    
    /**
     * 识别图片中的文字
     * @param image 图片对象
     * @param language 语言类型（mn/zh/both）
     * @return 识别出的文字
     */
    String recognize(BufferedImage image, String language);
    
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


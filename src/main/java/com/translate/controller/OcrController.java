package com.translate.controller;

import com.translate.dto.OcrResponse;
import com.translate.service.OcrService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Slf4j
@RestController
@RequestMapping("/ocr")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class OcrController {
    
    private final OcrService ocrService;
    
    /**
     * 图片文字识别接口
     * POST /api/ocr/recognize
     */
    @PostMapping(value = "/recognize", produces = "application/json;charset=UTF-8")
    public ResponseEntity<OcrResponse> recognize(
            @RequestParam("image") MultipartFile image,
            @RequestParam(value = "language", defaultValue = "both") String language) {
        
        log.info("收到OCR识别请求：文件大小={}KB, 语言={}", 
                image.getSize() / 1024, language);
        
        OcrResponse response = ocrService.recognizeText(image, language);
        
        return ResponseEntity.ok(response);
    }
    
    /**
     * 拍照识别接口（与上传识别使用相同的服务）
     * POST /api/ocr/camera
     */
    @PostMapping(value = "/camera", produces = "application/json;charset=UTF-8")
    public ResponseEntity<OcrResponse> recognizeFromCamera(
            @RequestParam("image") MultipartFile image,
            @RequestParam(value = "language", defaultValue = "both") String language) {
        
        log.info("收到拍照识别请求：文件大小={}KB, 语言={}", 
                image.getSize() / 1024, language);
        
        OcrResponse response = ocrService.recognizeText(image, language);
        
        return ResponseEntity.ok(response);
    }
}


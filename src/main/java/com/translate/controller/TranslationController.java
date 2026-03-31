package com.translate.controller;

import com.translate.dto.TranslationRequest;
import com.translate.dto.TranslationResponse;
import com.translate.service.TranslationService;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/translation")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TranslationController {
    
    private final TranslationService translationService;
    
    /**
     * 文本翻译接口
     * POST /api/translation/translate
     */
    @PostMapping(value = "/translate", produces = "application/json;charset=UTF-8")
    public ResponseEntity<TranslationResponse> translate(@Valid @RequestBody TranslationRequest request) {
        log.info("收到翻译请求：{} -> {}, 文本长度：{}", 
                request.getSourceLang(), request.getTargetLang(), request.getText().length());
        
        TranslationResponse response = translationService.translate(
                request.getText(),
                request.getSourceLang(),
                request.getTargetLang()
        );
        
        return ResponseEntity.ok(response);
    }
}


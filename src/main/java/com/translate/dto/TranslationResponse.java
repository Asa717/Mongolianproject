package com.translate.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TranslationResponse {
    private boolean success;
    private String originalText;
    private String translatedText;
    private String sourceLang;
    private String targetLang;
    private String message;
    
    public static TranslationResponse success(String originalText, String translatedText, 
                                             String sourceLang, String targetLang) {
        return new TranslationResponse(true, originalText, translatedText, 
                                      sourceLang, targetLang, "翻译成功");
    }
    
    public static TranslationResponse error(String message) {
        return new TranslationResponse(false, null, null, null, null, message);
    }
}


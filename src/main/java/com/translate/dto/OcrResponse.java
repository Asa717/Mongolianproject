package com.translate.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OcrResponse {
    private boolean success;
    private String recognizedText;
    private String language;
    private String message;
    
    public static OcrResponse success(String recognizedText, String language) {
        return new OcrResponse(true, recognizedText, language, "识别成功");
    }
    
    public static OcrResponse error(String message) {
        return new OcrResponse(false, null, null, message);
    }
}


package com.translate.dto;

import javax.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TranslationRequest {
    @NotBlank(message = "源文本不能为空")
    private String text;
    
    @NotBlank(message = "源语言不能为空")
    private String sourceLang; // mn 或 zh
    
    @NotBlank(message = "目标语言不能为空")
    private String targetLang; // mn 或 zh
}


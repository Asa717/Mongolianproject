package com.translate.dto;

import javax.validation.constraints.NotBlank;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class OcrRequest {
    @NotBlank(message = "图片文件不能为空")
    private MultipartFile image;
    
    private String language = "both"; // mn, zh, both
}


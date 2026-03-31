package com.translate.dto;

import javax.validation.constraints.NotBlank;
import lombok.Data;

/**
 * 登录请求DTO
 */
@Data
public class LoginRequest {
    
    @NotBlank(message = "用户名或邮箱不能为空")
    private String usernameOrEmail; // 用户名或邮箱
    
    @NotBlank(message = "密码不能为空")
    private String password;
}


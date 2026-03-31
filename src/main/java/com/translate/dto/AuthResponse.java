package com.translate.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 认证响应DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    
    private boolean success;
    private String message;
    private String token; // JWT token
    private UserInfo userInfo; // 用户信息
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserInfo {
        private Long id;
        private String username;
        private String email;
        private String nickname;
    }
    
    public static AuthResponse success(String token, UserInfo userInfo) {
        return new AuthResponse(true, "操作成功", token, userInfo);
    }
    
    public static AuthResponse success(String token, UserInfo userInfo, String message) {
        return new AuthResponse(true, message, token, userInfo);
    }
    
    public static AuthResponse error(String message) {
        return new AuthResponse(false, message, null, null);
    }
}


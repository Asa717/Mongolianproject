package com.translate.controller;

import com.translate.dto.AuthResponse;
import com.translate.dto.LoginRequest;
import com.translate.dto.RegisterRequest;
import com.translate.service.UserService;
import com.translate.util.JwtUtil;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * 认证控制器
 * 处理用户注册和登录
 */
@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {
    
    private final UserService userService;
    private final JwtUtil jwtUtil;
    
    /**
     * 用户注册接口
     * POST /api/auth/register
     */
    @PostMapping(value = "/register", produces = "application/json;charset=UTF-8")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        log.info("收到注册请求，用户名: {}", request.getUsername());
        AuthResponse response = userService.register(request);
        return ResponseEntity.ok(response);
    }
    
    /**
     * 用户登录接口
     * POST /api/auth/login
     */
    @PostMapping(value = "/login", produces = "application/json;charset=UTF-8")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        log.info("收到登录请求，用户名/邮箱: {}", request.getUsernameOrEmail());
        AuthResponse response = userService.login(request);
        return ResponseEntity.ok(response);
    }
    
    /**
     * 验证token接口（可选）
     * GET /api/auth/validate
     */
    @GetMapping("/validate")
    public ResponseEntity<AuthResponse> validateToken(@RequestHeader(value = "Authorization", required = false) String token) {
        if (token == null || token.trim().isEmpty()) {
            return ResponseEntity.ok(AuthResponse.error("未提供Token"));
        }
        
        // 移除 "Bearer " 前缀
        if (token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        
        if (jwtUtil.validateToken(token)) {
            // 这里可以进一步查询数据库获取最新用户信息，为了简单起见，仅返回验证成功
            return ResponseEntity.ok(AuthResponse.success(token, null, "Token验证成功"));
        } else {
            return ResponseEntity.ok(AuthResponse.error("Token无效或已过期"));
        }
    }
}


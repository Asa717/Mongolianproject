package com.translate.service;

import com.translate.dto.AuthResponse;
import com.translate.dto.LoginRequest;
import com.translate.dto.RegisterRequest;
import com.translate.entity.User;
import com.translate.repository.UserRepository;
import com.translate.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.lang.NonNull;

import java.util.Optional;

/**
 * 用户服务类
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    
    /**
     * 用户注册
     */
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // 检查用户名是否已存在
        if (userRepository.existsByUsername(request.getUsername())) {
            return AuthResponse.error("用户名已存在");
        }
        
        // 检查邮箱是否已存在
        if (userRepository.existsByEmail(request.getEmail())) {
            return AuthResponse.error("邮箱已被注册");
        }
        
        // 创建新用户
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword())); // 加密密码
        user.setNickname(request.getNickname() != null ? request.getNickname() : request.getUsername());
        
        try {
            user = userRepository.save(user);
            log.info("用户注册成功: {}", user.getUsername());
            
            // 生成JWT token
            String token = jwtUtil.generateToken(user.getId(), user.getUsername());
            
            // 构建用户信息
            AuthResponse.UserInfo userInfo = new AuthResponse.UserInfo(
                    user.getId(),
                    user.getUsername(),
                    user.getEmail(),
                    user.getNickname()
            );
            
            return AuthResponse.success(token, userInfo);
            
        } catch (Exception e) {
            log.error("用户注册失败: {}", e.getMessage(), e);
            return AuthResponse.error("注册失败: " + e.getMessage());
        }
    }
    
    /**
     * 用户登录
     */
    public AuthResponse login(LoginRequest request) {
        // 查找用户（支持用户名或邮箱登录）
        Optional<User> userOpt = userRepository.findByUsername(request.getUsernameOrEmail());
        if (!userOpt.isPresent()) {
            userOpt = userRepository.findByEmail(request.getUsernameOrEmail());
        }
        
        if (!userOpt.isPresent()) {
            return AuthResponse.error("用户名或密码错误");
        }
        
        User user = userOpt.get();
        
        // 验证密码
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return AuthResponse.error("用户名或密码错误");
        }
        
        log.info("用户登录成功: {}", user.getUsername());
        
        // 生成JWT token
        String token = jwtUtil.generateToken(user.getId(), user.getUsername());
        
        // 构建用户信息
        AuthResponse.UserInfo userInfo = new AuthResponse.UserInfo(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getNickname()
        );
        
        return AuthResponse.success(token, userInfo);
    }
    
    /**
     * 根据ID查找用户
     */
    public Optional<User> findById(@NonNull Long id) {
        return userRepository.findById(id);
    }
    
    /**
     * 根据用户名查找用户
     */
    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }
}


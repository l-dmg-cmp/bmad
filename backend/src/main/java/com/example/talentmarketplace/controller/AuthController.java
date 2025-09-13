package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.LoginRequest;
import com.example.talentmarketplace.dto.LoginResponse;
import com.example.talentmarketplace.dto.RegisterRequest;
import com.example.talentmarketplace.service.AuthService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        LoginResponse response = authService.login(loginRequest);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<LoginResponse> register(@Valid @RequestBody RegisterRequest registerRequest) {
        logger.info("Registering user with email: {}", registerRequest.getEmail());
        logger.info("User type: {}", registerRequest.getUserType());
        LoginResponse response = authService.register(registerRequest);
        logger.info("User registered successfully: {}", registerRequest.getEmail());
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/logout")
    public ResponseEntity<Void> logout(@RequestHeader("Authorization") String token) {
        authService.logout(token);
        return ResponseEntity.ok().build();
    }
}
package com.example.talentmarketplace.service;

import com.example.talentmarketplace.entity.TokenBlacklist;
import com.example.talentmarketplace.repository.TokenBlacklistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class TokenBlacklistService {

    private final TokenBlacklistRepository tokenBlacklistRepository;

    @Autowired
    public TokenBlacklistService(TokenBlacklistRepository tokenBlacklistRepository) {
        this.tokenBlacklistRepository = tokenBlacklistRepository;
    }

    public void blacklistToken(String token, LocalDateTime expiryDate) {
        System.out.println("TokenBlacklistService.blacklistToken - Adding token to blacklist: " + token.substring(0, Math.min(20, token.length())) + "...");
        TokenBlacklist tokenBlacklist = new TokenBlacklist();
        tokenBlacklist.setToken(token);
        tokenBlacklist.setExpiryDate(expiryDate);
        TokenBlacklist saved = tokenBlacklistRepository.save(tokenBlacklist);
        System.out.println("TokenBlacklistService.blacklistToken - Token saved with ID: " + saved.getId());
    }

    public boolean isTokenBlacklisted(String token) {
        boolean exists = tokenBlacklistRepository.existsByToken(token);
        System.out.println("TokenBlacklistService.isTokenBlacklisted - Checking token: " + token.substring(0, Math.min(20, token.length())) + "..., Exists: " + exists);
        return exists;
    }
}
package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.CreateNotificationTokenDTO;
import com.example.talentmarketplace.entity.NotificationToken;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.repository.NotificationTokenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class NotificationTokenService {

    private final NotificationTokenRepository notificationTokenRepository;
    private final UserService userService;

    @Autowired
    public NotificationTokenService(NotificationTokenRepository notificationTokenRepository, UserService userService) {
        this.notificationTokenRepository = notificationTokenRepository;
        this.userService = userService;
    }

    @Transactional
    public NotificationToken createOrUpdateToken(CreateNotificationTokenDTO createNotificationTokenDTO) {
        User currentUser = userService.getCurrentUser();
        if (currentUser == null) {
            throw new IllegalStateException("No authenticated user found");
        }

        // Check if token already exists
        Optional<NotificationToken> existingToken = notificationTokenRepository.findByToken(createNotificationTokenDTO.getToken());
        
        if (existingToken.isPresent()) {
            // Update existing token with new user and platform
            NotificationToken token = existingToken.get();
            token.setUser(currentUser);
            token.setPlatform(createNotificationTokenDTO.getPlatform());
            return notificationTokenRepository.save(token);
        } else {
            // Create new token
            NotificationToken notificationToken = new NotificationToken();
            notificationToken.setUser(currentUser);
            notificationToken.setToken(createNotificationTokenDTO.getToken());
            notificationToken.setPlatform(createNotificationTokenDTO.getPlatform());
            return notificationTokenRepository.save(notificationToken);
        }
    }

    @Transactional
    public void deleteToken(String token) {
        notificationTokenRepository.deleteByToken(token);
    }
}
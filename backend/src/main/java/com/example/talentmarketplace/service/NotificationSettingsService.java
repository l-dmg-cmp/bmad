package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.NotificationSettingsDTO;
import com.example.talentmarketplace.entity.NotificationSettings;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.repository.NotificationSettingsRepository;
import com.example.talentmarketplace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class NotificationSettingsService {

    private final NotificationSettingsRepository notificationSettingsRepository;
    private final UserRepository userRepository;

    @Autowired
    public NotificationSettingsService(NotificationSettingsRepository notificationSettingsRepository, UserRepository userRepository) {
        this.notificationSettingsRepository = notificationSettingsRepository;
        this.userRepository = userRepository;
    }

    public NotificationSettingsDTO getNotificationSettings() {
        User user = getCurrentUser();
        NotificationSettings settings = notificationSettingsRepository.findByUser(user)
                .orElseGet(() -> createDefaultSettings(user));
        return toDTO(settings);
    }

    public NotificationSettingsDTO updateNotificationSettings(NotificationSettingsDTO settingsDTO) {
        User user = getCurrentUser();
        NotificationSettings settings = notificationSettingsRepository.findByUser(user)
                .orElseGet(() -> createDefaultSettings(user));
        settings.setNewMessages(settingsDTO.getNewMessages());
        settings.setHiringRequests(settingsDTO.getHiringRequests());
        notificationSettingsRepository.save(settings);
        return toDTO(settings);
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    private NotificationSettings createDefaultSettings(User user) {
        NotificationSettings settings = new NotificationSettings();
        settings.setUser(user);
        settings.setNewMessages(true);
        settings.setHiringRequests(true);
        return notificationSettingsRepository.save(settings);
    }

    private NotificationSettingsDTO toDTO(NotificationSettings settings) {
        NotificationSettingsDTO dto = new NotificationSettingsDTO();
        dto.setNewMessages(settings.getNewMessages());
        dto.setHiringRequests(settings.getHiringRequests());
        return dto;
    }
}
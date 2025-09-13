package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.NotificationSettingsDTO;
import com.example.talentmarketplace.service.NotificationSettingsService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
public class SettingsController {

    private final NotificationSettingsService notificationSettingsService;

    @Autowired
    public SettingsController(NotificationSettingsService notificationSettingsService) {
        this.notificationSettingsService = notificationSettingsService;
    }

    @GetMapping("/notifications")
    public ResponseEntity<NotificationSettingsDTO> getNotificationSettings() {
        return ResponseEntity.ok(notificationSettingsService.getNotificationSettings());
    }

    @PutMapping("/notifications")
    public ResponseEntity<NotificationSettingsDTO> updateNotificationSettings(@Valid @RequestBody NotificationSettingsDTO notificationSettingsDTO) {
        return ResponseEntity.ok(notificationSettingsService.updateNotificationSettings(notificationSettingsDTO));
    }
}
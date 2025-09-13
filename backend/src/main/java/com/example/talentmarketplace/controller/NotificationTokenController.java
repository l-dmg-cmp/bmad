package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.CreateNotificationTokenDTO;
import com.example.talentmarketplace.entity.NotificationToken;
import com.example.talentmarketplace.service.NotificationTokenService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notification_tokens")
public class NotificationTokenController {

    private final NotificationTokenService notificationTokenService;

    @Autowired
    public NotificationTokenController(NotificationTokenService notificationTokenService) {
        this.notificationTokenService = notificationTokenService;
    }

    @PostMapping
    public ResponseEntity<NotificationToken> createOrUpdateToken(@Valid @RequestBody CreateNotificationTokenDTO createNotificationTokenDTO) {
        NotificationToken token = notificationTokenService.createOrUpdateToken(createNotificationTokenDTO);
        return ResponseEntity.ok(token);
    }

    @DeleteMapping("/{token}")
    public ResponseEntity<Void> deleteToken(@PathVariable String token) {
        notificationTokenService.deleteToken(token);
        return ResponseEntity.ok().build();
    }
}
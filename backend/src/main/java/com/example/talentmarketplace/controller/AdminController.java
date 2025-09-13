package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.UserDTO;
import com.example.talentmarketplace.entity.Conversation;
import com.example.talentmarketplace.entity.Referral;
import com.example.talentmarketplace.entity.Specialty;
import com.example.talentmarketplace.service.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.Collections;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final SpecialtyService specialtyService;
    private final ImpersonationService impersonationService;
    private final UserService userService;
    private final ConversationService conversationService;
    private final DeveloperService developerService;
    private final ReferralService referralService;

    @Autowired
    public AdminController(SpecialtyService specialtyService, ImpersonationService impersonationService, UserService userService, ConversationService conversationService, DeveloperService developerService, ReferralService referralService) {
        this.specialtyService = specialtyService;
        this.impersonationService = impersonationService;
        this.userService = userService;
        this.conversationService = conversationService;
        this.developerService = developerService;
        this.referralService = referralService;
    }

    @PostMapping("/specialties")
    public ResponseEntity<Specialty> createSpecialty(@Valid @RequestBody Specialty specialty) {
        Specialty newSpecialty = specialtyService.createSpecialty(specialty);
        return ResponseEntity.created(URI.create("/api/admin/specialties/" + newSpecialty.getId())).body(newSpecialty);
    }

    @PutMapping("/specialties/{id}")
    public ResponseEntity<Specialty> updateSpecialty(@PathVariable Long id, @Valid @RequestBody Specialty specialtyDetails) {
        return ResponseEntity.ok(specialtyService.updateSpecialty(id, specialtyDetails));
    }

    @DeleteMapping("/specialties/{id}")
    public ResponseEntity<Void> deleteSpecialty(@PathVariable Long id) {
        specialtyService.deleteSpecialty(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/users/{id}/impersonate")
    public ResponseEntity<?> impersonateUser(@PathVariable Long id) {
        String token = impersonationService.impersonateUser(id);
        return ResponseEntity.ok(Collections.singletonMap("token", token));
    }
    @GetMapping("/users")
    public ResponseEntity<Page<UserDTO>> getAllUsers(Pageable pageable) {
        return ResponseEntity.ok(userService.getAllUsers(pageable));
    }

    @GetMapping("/conversations")
    public ResponseEntity<Page<Conversation>> getAllConversations(Pageable pageable) {
        return ResponseEntity.ok(conversationService.getAllConversations(pageable));
    }

    @PostMapping("/developers/{id}/invisiblize")
    public ResponseEntity<Void> invisiblizeDeveloperProfile(@PathVariable Long id) {
        developerService.invisiblizeDeveloperProfile(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/referrals")
    public ResponseEntity<Page<Referral>> getAllReferrals(Pageable pageable) {
        return ResponseEntity.ok(referralService.getAllReferrals(pageable));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getSystemWideStatistics() {
        // Placeholder for implementation
        return ResponseEntity.ok(Collections.emptyMap());
    }

    @GetMapping("/stats/user/{id}")
    public ResponseEntity<Map<String, Object>> getUserStatistics(@PathVariable Long id) {
        // Placeholder for implementation
        return ResponseEntity.ok(Collections.emptyMap());
    }
}
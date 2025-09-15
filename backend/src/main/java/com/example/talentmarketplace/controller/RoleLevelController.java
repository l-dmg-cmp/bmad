package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.entity.RoleLevel;
import com.example.talentmarketplace.service.RoleLevelService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/role-levels")
public class RoleLevelController {

    private final RoleLevelService roleLevelService;

    public RoleLevelController(RoleLevelService roleLevelService) {
        this.roleLevelService = roleLevelService;
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<?> createRoleLevel(@Valid @RequestBody RoleLevel roleLevel) {
        try {
            RoleLevel savedRoleLevel = roleLevelService.createRoleLevel(roleLevel);
            return ResponseEntity.ok(savedRoleLevel);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public List<RoleLevel> getAllRoleLevels() {
        return roleLevelService.getAllRoleLevels();
    }
}
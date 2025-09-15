package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.entity.RoleLevel;
import com.example.talentmarketplace.entity.RoleLevel;
import com.example.talentmarketplace.repository.RoleLevelRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/role-levels")
public class RoleLevelController {

    @Autowired
    private RoleLevelRepository roleLevelRepository;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<RoleLevel> createRoleLevel(@Valid @RequestBody RoleLevel roleLevel) {
        RoleLevel savedRoleLevel = roleLevelRepository.save(roleLevel);
        return ResponseEntity.ok(savedRoleLevel);
    }

    @GetMapping
    public List<RoleLevel> getAllRoleLevels() {
        List<RoleLevel> roleLevels = roleLevelRepository.findAll();
        return roleLevelRepository.findAll();
    }
}
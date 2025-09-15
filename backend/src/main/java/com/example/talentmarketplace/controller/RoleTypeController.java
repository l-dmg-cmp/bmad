package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.entity.RoleType;
import com.example.talentmarketplace.repository.RoleTypeRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/role-types")
public class RoleTypeController {

    @Autowired
    private RoleTypeRepository roleTypeRepository;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public ResponseEntity<RoleType> createRoleType(@Valid @RequestBody RoleType roleType) {
        RoleType savedRoleType = roleTypeRepository.save(roleType);
        return ResponseEntity.ok(savedRoleType);
    }

    @GetMapping
    public List<RoleType> getAllRoleTypes() {
        return roleTypeRepository.findAll();
    }
}
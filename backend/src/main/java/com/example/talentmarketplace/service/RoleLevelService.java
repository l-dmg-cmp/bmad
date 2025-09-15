package com.example.talentmarketplace.service;

import com.example.talentmarketplace.entity.RoleLevel;
import com.example.talentmarketplace.repository.RoleLevelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoleLevelService {

    @Autowired
    private RoleLevelRepository roleLevelRepository;

    public RoleLevel createRoleLevel(RoleLevel roleLevel) throws Exception {
        if (roleLevelRepository.findByName(roleLevel.getName()).isPresent()) {
            throw new Exception("RoleLevel with name " + roleLevel.getName() + " already exists");
        }
        return roleLevelRepository.save(roleLevel);
    }

    public List<RoleLevel> getAllRoleLevels() {
        return roleLevelRepository.findAll();
    }
}
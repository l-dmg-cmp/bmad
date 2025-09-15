package com.example.talentmarketplace.repository;

import com.example.talentmarketplace.entity.RoleLevel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleLevelRepository extends JpaRepository<RoleLevel, Long> {
    Optional<RoleLevel> findByName(String name);
}
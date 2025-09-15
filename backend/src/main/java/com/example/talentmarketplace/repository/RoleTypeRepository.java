package com.example.talentmarketplace.repository;

import com.example.talentmarketplace.entity.RoleType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleTypeRepository extends JpaRepository<RoleType, Long> {
    Optional<RoleType> findByName(String name);
}
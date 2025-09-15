package com.example.talentmarketplace.repository;

import com.example.talentmarketplace.entity.Specialty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SpecialtyRepository extends JpaRepository<Specialty, Long> {
    java.util.Optional<Specialty> findByName(String name);
}
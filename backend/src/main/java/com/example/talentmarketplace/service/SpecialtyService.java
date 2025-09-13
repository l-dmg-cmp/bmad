package com.example.talentmarketplace.service;

import com.example.talentmarketplace.entity.Specialty;
import com.example.talentmarketplace.exception.ResourceNotFoundException;
import com.example.talentmarketplace.repository.SpecialtyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SpecialtyService {

    private final SpecialtyRepository specialtyRepository;

    @Autowired
    public SpecialtyService(SpecialtyRepository specialtyRepository) {
        this.specialtyRepository = specialtyRepository;
    }

    @Transactional
    public Specialty createSpecialty(Specialty specialty) {
        return specialtyRepository.save(specialty);
    }

    @Transactional
    public Specialty updateSpecialty(Long id, Specialty specialtyDetails) {
        Specialty specialty = specialtyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Specialty not found with id: " + id));
        specialty.setName(specialtyDetails.getName());
        return specialtyRepository.save(specialty);
    }

    @Transactional
    public void deleteSpecialty(Long id) {
        if (!specialtyRepository.existsById(id)) {
            throw new ResourceNotFoundException("Specialty not found with id: " + id);
        }
        specialtyRepository.deleteById(id);
    }
}
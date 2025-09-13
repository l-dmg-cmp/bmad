package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.CreateDeveloperDTO;
import com.example.talentmarketplace.dto.DeveloperDTO;
import com.example.talentmarketplace.dto.UpdateDeveloperDTO;
import com.example.talentmarketplace.entity.Developer;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.exception.ResourceNotFoundException;
import com.example.talentmarketplace.repository.DeveloperRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DeveloperService {

    private final DeveloperRepository developerRepository;
    private final UserService userService;

    @Autowired
    public DeveloperService(DeveloperRepository developerRepository, UserService userService) {
        this.developerRepository = developerRepository;
        this.userService = userService;
    }

    public List<DeveloperDTO> getAllDevelopers() {
        return developerRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public DeveloperDTO getDeveloperById(Long id) {
        Developer developer = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));
        return convertToDTO(developer);
    }

    @Transactional
    public DeveloperDTO createDeveloper(CreateDeveloperDTO createDeveloperDTO) {
        User currentUser = userService.getCurrentUser();
        if (currentUser == null) {
            throw new IllegalStateException("No authenticated user found");
        }

        Developer developer = new Developer();
        developer.setUser(currentUser);
        developer.setName(createDeveloperDTO.getName());
        developer.setBio(createDeveloperDTO.getBio());
        developer.setLocation(createDeveloperDTO.getLocation());
        developer.setProfilePicture(createDeveloperDTO.getProfilePicture());
        // Set default search status, for example
        developer.setSearchStatus(com.example.talentmarketplace.entity.SearchStatus.NOT_INTERESTED);
        
        Developer savedDeveloper = developerRepository.save(developer);
        return convertToDTO(savedDeveloper);
    }

    @Transactional
    public DeveloperDTO updateDeveloper(Long id, UpdateDeveloperDTO updateDeveloperDTO) {
        Developer developer = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));

        if (updateDeveloperDTO.getName() != null) {
            developer.setName(updateDeveloperDTO.getName());
        }
        if (updateDeveloperDTO.getBio() != null) {
            developer.setBio(updateDeveloperDTO.getBio());
        }
        if (updateDeveloperDTO.getLocation() != null) {
            developer.setLocation(updateDeveloperDTO.getLocation());
        }
        if (updateDeveloperDTO.getProfilePicture() != null) {
            developer.setProfilePicture(updateDeveloperDTO.getProfilePicture());
        }
        if (updateDeveloperDTO.getSearchStatus() != null) {
            developer.setSearchStatus(updateDeveloperDTO.getSearchStatus());
        }

        Developer updatedDeveloper = developerRepository.save(developer);
        return convertToDTO(updatedDeveloper);
    }

    private DeveloperDTO convertToDTO(Developer developer) {
        DeveloperDTO developerDTO = new DeveloperDTO();
        developerDTO.setId(developer.getId());
        developerDTO.setName(developer.getName());
        developerDTO.setBio(developer.getBio());
        developerDTO.setLocation(developer.getLocation());
        developerDTO.setProfilePicture(developer.getProfilePicture());
        developerDTO.setSearchStatus(developer.getSearchStatus());
        return developerDTO;
    }
}
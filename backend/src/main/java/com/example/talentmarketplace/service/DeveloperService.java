package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.CreateDeveloperDTO;
import com.example.talentmarketplace.dto.DeveloperDTO;
import com.example.talentmarketplace.dto.RegisterRequest;
import com.example.talentmarketplace.dto.UpdateDeveloperDTO;
import com.example.talentmarketplace.entity.Developer;
import com.example.talentmarketplace.entity.SearchStatus;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.exception.ResourceNotFoundException;
import com.example.talentmarketplace.repository.DeveloperRepository;
import com.example.talentmarketplace.entity.*;
import com.example.talentmarketplace.repository.RoleLevelRepository;
import com.example.talentmarketplace.repository.RoleTypeRepository;
import com.example.talentmarketplace.repository.SpecialtyRepository;
import com.example.talentmarketplace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.talentmarketplace.specification.DeveloperSpecification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class DeveloperService {

    private final DeveloperRepository developerRepository;
    private final UserRepository userRepository;
    private final SpecialtyRepository specialtyRepository;
    private final RoleLevelRepository roleLevelRepository;
    private final RoleTypeRepository roleTypeRepository;

    @Autowired
    public DeveloperService(DeveloperRepository developerRepository, UserRepository userRepository, SpecialtyRepository specialtyRepository, RoleLevelRepository roleLevelRepository, RoleTypeRepository roleTypeRepository) {
        this.developerRepository = developerRepository;
        this.userRepository = userRepository;
        this.specialtyRepository = specialtyRepository;
        this.roleLevelRepository = roleLevelRepository;
        this.roleTypeRepository = roleTypeRepository;
    }

    public Page<DeveloperDTO> searchDevelopers(
            String query,
            List<String> roleLevels,
            List<String> roleTypes,
            List<String> specialties,
            String location,
            Pageable pageable,
           String searchStatus
    ) {
        org.slf4j.Logger logger = org.slf4j.LoggerFactory.getLogger(DeveloperService.class);
        logger.info("Searching developers with criteria: query={}, roleLevels={}, roleTypes={}, specialties={}, location={}, searchStatus={}, pageable={}",
                query, roleLevels, roleTypes, specialties, location, searchStatus, pageable);
        Specification<Developer> spec = DeveloperSpecification.getDevelopersByCriteria(
                query,
                roleLevels,
                roleTypes,
                specialties,
                location,
               searchStatus
        );
        return developerRepository.findAll(spec, pageable)
                .map(this::convertToDTO);
    }

    public DeveloperDTO getDeveloperById(Long id) {
        Developer developer = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));
        return convertToDTO(developer);
    }

    @Transactional
    public DeveloperDTO createDeveloper(CreateDeveloperDTO createDeveloperDTO) {
        org.slf4j.Logger logger = org.slf4j.LoggerFactory.getLogger(DeveloperService.class);
        logger.info("Attempting to create developer with DTO: {}", createDeveloperDTO);
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username;

        if (principal instanceof UserDetails) {
            username = ((UserDetails) principal).getUsername();
        } else {
            username = principal.toString();
        }

        User currentUser = userRepository.findByEmail(username)
                .orElseThrow(() -> new IllegalStateException("User not found with email: " + username));

        Developer developer = new Developer();
        developer.setUser(currentUser);
        developer.setName(createDeveloperDTO.getName());
        developer.setHero(createDeveloperDTO.getHero());
        developer.setBio(createDeveloperDTO.getBio());
        developer.setLocation(createDeveloperDTO.getLocation());
        developer.setProfilePicture(createDeveloperDTO.getProfilePicture());
        // Set default search status
        developer.setSearchStatus(SearchStatus.NOT_INTERESTED);

        // Handle Specialties
        Set<Specialty> specialties = new HashSet<>();
        if (createDeveloperDTO.getSpecialties() != null) {
            for (String specialtyName : createDeveloperDTO.getSpecialties()) {
                Specialty specialty = specialtyRepository.findByName(specialtyName)
                        .orElseGet(() -> {
                            Specialty newSpecialty = new Specialty();
                            newSpecialty.setName(specialtyName);
                            return specialtyRepository.save(newSpecialty);
                        });
                specialties.add(specialty);
            }
        }
        developer.setSpecialties(specialties);

        Developer savedDeveloper = developerRepository.save(developer);

        // Create RoleLevel and RoleType
        if (createDeveloperDTO.getRoleLevel() != null) {
            roleLevelRepository.findByName(createDeveloperDTO.getRoleLevel())
                .ifPresent(savedDeveloper::setRoleLevel);
        }
        if (createDeveloperDTO.getRoleType() != null) {
            roleTypeRepository.findByName(createDeveloperDTO.getRoleType())
                .ifPresent(savedDeveloper::setRoleType);
        }


        return convertToDTO(savedDeveloper);
    }

    @Transactional
    public void createDeveloperProfile(User user, RegisterRequest request) {
        Developer developer = new Developer();
        developer.setUser(user);
        developer.setName("");
        developer.setBio(request.getBio());
        developer.setLocation(request.getLocation());
        developer.setSearchStatus(request.getSearchStatus());

        // Create and associate RoleLevel
        if (request.getRoleLevel() != null) {
            roleLevelRepository.findByName(request.getRoleLevel())
                .ifPresent(developer::setRoleLevel);
        }

        // Create and associate RoleType
        if (request.getRoleType() != null) {
            roleTypeRepository.findByName(request.getRoleType())
                .ifPresent(developer::setRoleType);
        }

        // Handle Specialties
        if (request.getSpecialties() != null) {
            Set<Specialty> specialties = new HashSet<>();
            for (String specialtyName : request.getSpecialties()) {
                Specialty specialty = specialtyRepository.findByName(specialtyName)
                        .orElseGet(() -> {
                            Specialty newSpecialty = new Specialty();
                            newSpecialty.setName(specialtyName);
                            return specialtyRepository.save(newSpecialty);
                        });
                specialties.add(specialty);
            }
            developer.setSpecialties(specialties);
        }

        developerRepository.save(developer);
    }

    @Transactional
    public DeveloperDTO updateDeveloper(Long id, UpdateDeveloperDTO updateDeveloperDTO) {
        // Get the current authenticated user
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String username;

        if (principal instanceof UserDetails) {
            username = ((UserDetails) principal).getUsername();
        } else {
            username = principal.toString();
        }

        User currentUser = userRepository.findByEmail(username)
                .orElseThrow(() -> new IllegalStateException("User not found with email: " + username));

        Developer developer = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));

        // Authorization check: ensure the current user owns this developer profile
        if (!developer.getUser().getId().equals(currentUser.getId())) {
            throw new SecurityException("You are not authorized to edit this developer profile");
        }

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
        if (updateDeveloperDTO.getRate() != null) {
            developer.setRate(updateDeveloperDTO.getRate());
        }
        if (updateDeveloperDTO.getSearchStatus() != null) {
            developer.setSearchStatus(updateDeveloperDTO.getSearchStatus());
        }

       if (updateDeveloperDTO.getLinkedin() != null) {
           developer.setLinkedin(updateDeveloperDTO.getLinkedin());
       }
       if (updateDeveloperDTO.getGithub() != null) {
           developer.setGithub(updateDeveloperDTO.getGithub());
       }
       if (updateDeveloperDTO.getTwitter() != null) {
           developer.setTwitter(updateDeveloperDTO.getTwitter());
       }

        // Handle RoleLevel
        if (updateDeveloperDTO.getRoleLevel() != null) {
            roleLevelRepository.findByName(updateDeveloperDTO.getRoleLevel())
                .ifPresent(developer::setRoleLevel);
        }

        // Handle RoleType
        if (updateDeveloperDTO.getRoleType() != null) {
            roleTypeRepository.findByName(updateDeveloperDTO.getRoleType())
                .ifPresent(developer::setRoleType);
        }

        // Handle Specialties
        if (updateDeveloperDTO.getSpecialties() != null) {
            Set<Specialty> specialties = new HashSet<>();
            for (String specialtyName : updateDeveloperDTO.getSpecialties()) {
                Specialty specialty = specialtyRepository.findByName(specialtyName)
                        .orElseGet(() -> {
                            Specialty newSpecialty = new Specialty();
                            newSpecialty.setName(specialtyName);
                            return specialtyRepository.save(newSpecialty);
                        });
                specialties.add(specialty);
            }
            developer.setSpecialties(specialties);
        }

        Developer updatedDeveloper = developerRepository.save(developer);
        return convertToDTO(updatedDeveloper);
    }
    @Transactional
    public void invisiblizeDeveloperProfile(Long id) {
        Developer developer = developerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + id));
        developer.setSearchStatus(SearchStatus.INVISIBLE);
        developerRepository.save(developer);
    }

    public DeveloperDTO convertToDTO(Developer developer) {
        return mapToDTO(developer);
    }

    public DeveloperDTO mapToDTO(Developer developer) {
        DeveloperDTO developerDTO = new DeveloperDTO();
        developerDTO.setId(developer.getId());
        developerDTO.setName(developer.getName());
        developerDTO.setBio(developer.getBio());
        developerDTO.setLocation(developer.getLocation());
        developerDTO.setProfilePicture(developer.getProfilePicture());
        developerDTO.setSearchStatus(developer.getSearchStatus());
        if (developer.getRoleLevel() != null) {
            developerDTO.setRoleLevel(developer.getRoleLevel().getName());
        }
        if (developer.getRoleType() != null) {
            developerDTO.setRoleType(developer.getRoleType().getName());
        }
        if (developer.getSpecialties() != null) {
            developerDTO.setSpecialties(developer.getSpecialties().stream()
                    .map(Specialty::getName)
                    .collect(Collectors.toSet()));
        }
        developerDTO.setMissingFields(getMissingFields(developer));
        developerDTO.setRate(developer.getRate());
       developerDTO.setLinkedin(developer.getLinkedin());
       developerDTO.setGithub(developer.getGithub());
       developerDTO.setTwitter(developer.getTwitter());
        return developerDTO;
    }

    private List<String> getMissingFields(Developer developer) {
        List<String> missingFields = new ArrayList<>();

        if (developer.getName() == null || developer.getName().isEmpty()) {
            missingFields.add("name");
        }
        if (developer.getBio() == null || developer.getBio().isEmpty()) {
            missingFields.add("bio");
        }
        if (developer.getLocation() == null || developer.getLocation().isEmpty()) {
            missingFields.add("location");
        }
        if (developer.getSpecialties() == null || developer.getSpecialties().isEmpty()) {
            missingFields.add("specialties");
        }
        if (developer.getRoleLevel() == null) {
            missingFields.add("role_level");
        }
        if (developer.getRoleType() == null) {
            missingFields.add("role_type");
        }

        return missingFields;
    }
}
package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.BusinessDTO;
import com.example.talentmarketplace.dto.CreateBusinessDTO;
import com.example.talentmarketplace.dto.RegisterRequest;
import com.example.talentmarketplace.dto.UpdateBusinessDTO;
import com.example.talentmarketplace.entity.Business;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.exception.ResourceNotFoundException;
import com.example.talentmarketplace.repository.BusinessRepository;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.talentmarketplace.specification.BusinessSpecification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.stream.Collectors;

@Service
public class BusinessService {

    private final BusinessRepository businessRepository;
    private final UserService userService;

    @Autowired
    public BusinessService(BusinessRepository businessRepository, UserService userService) {
        this.businessRepository = businessRepository;
        this.userService = userService;
    }

    public BusinessDTO getBusinessById(Long id) {
        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Business not found with id: " + id));
        return convertToDTO(business);
    }

    @Transactional
    public BusinessDTO createBusiness(CreateBusinessDTO createBusinessDTO) {
        User currentUser = userService.getCurrentUser();
        if (currentUser == null) {
            throw new IllegalStateException("No authenticated user found");
        }

        Business business = new Business();
        business.setUser(currentUser);
        business.setName(createBusinessDTO.getName());
        business.setBio(createBusinessDTO.getBio());
        business.setLocation(createBusinessDTO.getLocation());
        business.setLogoUrl(createBusinessDTO.getLogoUrl());
        business.setNotifications(createBusinessDTO.isNotifications());
        business.setInvisible(createBusinessDTO.isInvisible());

        Business savedBusiness = businessRepository.save(business);
        return convertToDTO(savedBusiness);
    }

    @Transactional
    public void createBusinessProfile(User user, RegisterRequest request) {
        Business business = new Business();
        business.setUser(user);
        
        // Use company name if provided, otherwise use user's email as default
        String businessName = request.getCompanyName();
        if (businessName == null || businessName.trim().isEmpty()) {
            businessName = user.getEmail() + " Business";
        }
        business.setName(businessName);
        
        businessRepository.save(business);
    }

    @Transactional
    public BusinessDTO updateBusiness(Long id, UpdateBusinessDTO updateBusinessDTO) {
        User currentUser = userService.getCurrentUser();
        if (currentUser == null) {
            throw new IllegalStateException("No authenticated user found");
        }

        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Business not found with id: " + id));

        if (!business.getUser().getId().equals(currentUser.getId())) {
            throw new SecurityException("You are not authorized to edit this business profile");
        }

        if (updateBusinessDTO.getName() != null) {
            business.setName(updateBusinessDTO.getName());
        }
        if (updateBusinessDTO.getBio() != null) {
            business.setBio(updateBusinessDTO.getBio());
        }
        if (updateBusinessDTO.getLocation() != null) {
            business.setLocation(updateBusinessDTO.getLocation());
        }
        if (updateBusinessDTO.getLogoUrl() != null) {
            business.setLogoUrl(updateBusinessDTO.getLogoUrl());
        }
        if (updateBusinessDTO.getNotifications() != null) {
            business.setNotifications(updateBusinessDTO.getNotifications());
        }
        if (updateBusinessDTO.getInvisible() != null) {
            business.setInvisible(updateBusinessDTO.getInvisible());
        }
       if (updateBusinessDTO.getCompanyWebsite() != null) {
           business.setCompanyWebsite(updateBusinessDTO.getCompanyWebsite());
       }

        Business updatedBusiness = businessRepository.save(business);
        return convertToDTO(updatedBusiness);
    }

    public BusinessDTO convertToDTO(Business business) {
        return mapToDTO(business);
    }

    public Page<BusinessDTO> searchBusinesses(String name, String location, Pageable pageable) {
        Specification<Business> spec = Specification.where(BusinessSpecification.nameContains(name))
                .and(BusinessSpecification.locationContains(location))
                .and(BusinessSpecification.isVisible());

        return businessRepository.findAll(spec, pageable).map(this::convertToDTO);
    }

    public BusinessDTO mapToDTO(Business business) {
        BusinessDTO businessDTO = new BusinessDTO();
        businessDTO.setId(business.getId());
        businessDTO.setName(business.getName());
        businessDTO.setBio(business.getBio());
        businessDTO.setLocation(business.getLocation());
        businessDTO.setLogoUrl(business.getLogoUrl());
        businessDTO.setNotifications(business.isNotifications());
        businessDTO.setInvisible(business.isInvisible());
       businessDTO.setCompanyWebsite(business.getCompanyWebsite());
        return businessDTO;
    }
}
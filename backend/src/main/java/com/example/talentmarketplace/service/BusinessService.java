package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.BusinessDTO;
import com.example.talentmarketplace.dto.CreateBusinessDTO;
import com.example.talentmarketplace.dto.UpdateBusinessDTO;
import com.example.talentmarketplace.entity.Business;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.exception.ResourceNotFoundException;
import com.example.talentmarketplace.repository.BusinessRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BusinessService {

    private final BusinessRepository businessRepository;
    private final UserService userService;

    @Autowired
    public BusinessService(BusinessRepository businessRepository, UserService userService) {
        this.businessRepository = businessRepository;
        this.userService = userService;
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
        business.setProfilePicture(createBusinessDTO.getProfilePicture());

        Business savedBusiness = businessRepository.save(business);
        return convertToDTO(savedBusiness);
    }

    @Transactional
    public BusinessDTO updateBusiness(Long id, UpdateBusinessDTO updateBusinessDTO) {
        Business business = businessRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Business not found with id: " + id));

        if (updateBusinessDTO.getName() != null) {
            business.setName(updateBusinessDTO.getName());
        }
        if (updateBusinessDTO.getBio() != null) {
            business.setBio(updateBusinessDTO.getBio());
        }
        if (updateBusinessDTO.getLocation() != null) {
            business.setLocation(updateBusinessDTO.getLocation());
        }
        if (updateBusinessDTO.getProfilePicture() != null) {
            business.setProfilePicture(updateBusinessDTO.getProfilePicture());
        }

        Business updatedBusiness = businessRepository.save(business);
        return convertToDTO(updatedBusiness);
    }

    private BusinessDTO convertToDTO(Business business) {
        BusinessDTO businessDTO = new BusinessDTO();
        businessDTO.setId(business.getId());
        businessDTO.setName(business.getName());
        businessDTO.setBio(business.getBio());
        businessDTO.setLocation(business.getLocation());
        businessDTO.setProfilePicture(business.getProfilePicture());
        return businessDTO;
    }
}
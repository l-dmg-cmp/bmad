package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.BusinessDTO;
import com.example.talentmarketplace.dto.ConversationDTO;
import com.example.talentmarketplace.dto.DeveloperDTO;
import com.example.talentmarketplace.entity.*;
import com.example.talentmarketplace.repository.*;
import com.example.talentmarketplace.specification.UserSpecification;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
@Transactional
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DeveloperRepository developerRepository;

    @Autowired
    private BusinessRepository businessRepository;

    @Autowired
    private ConversationRepository conversationRepository;

    @Autowired
    private DeveloperService developerService;

    @Autowired
    private BusinessService businessService;

    @Autowired
    private ConversationService conversationService;

    /**
     * Get all users with search and pagination
     */
    public Page<Map<String, Object>> getUsers(String query, Pageable pageable) {
        Specification<User> spec = UserSpecification.searchByEmailOrName(query);
        Page<User> users = userRepository.findAll(spec, pageable);
        
        return users.map(this::mapUserToAdminView);
    }

    /**
     * Get all conversations with pagination
     */
    public Page<ConversationDTO> getConversations(Pageable pageable) {
        Page<Conversation> conversations = conversationRepository.findAll(pageable);
        return conversations.map(conversationService::mapToDTO);
    }

    /**
     * Hide (invisiblize) a developer profile
     */
    public void invisiblizeDeveloper(Long developerId) {
        Developer developer = developerRepository.findById(developerId)
            .orElseThrow(() -> new RuntimeException("Developer not found"));
        
        // Set search status to NOT_INTERESTED to hide from public view
        developer.setSearchStatus(SearchStatus.NOT_INTERESTED);
        developerRepository.save(developer);
    }

    /**
     * Get all users with referral codes
     */
    public Page<Map<String, Object>> getReferrals(Pageable pageable) {
        Page<User> users = userRepository.findByReferralCodeIsNotNull(pageable);
        return users.map(this::mapUserToAdminView);
    }

    /**
     * Map user to admin view with profile information
     */
    private Map<String, Object> mapUserToAdminView(User user) {
        Map<String, Object> userMap = new HashMap<>();
        userMap.put("id", user.getId());
        userMap.put("email", user.getEmail());
        userMap.put("userType", user.getUserType());
        userMap.put("createdAt", user.getCreatedAt());
        userMap.put("referralCode", user.getReferralCode());
        
        // Add profile information based on user type
        if (user.getUserType() == UserType.DEVELOPER && user.getDeveloper() != null) {
            DeveloperDTO developerDTO = developerService.mapToDTO(user.getDeveloper());
            userMap.put("profile", developerDTO);
        } else if (user.getUserType() == UserType.BUSINESS && user.getBusiness() != null) {
            BusinessDTO businessDTO = businessService.mapToDTO(user.getBusiness());
            userMap.put("profile", businessDTO);
        }
        
        return userMap;
    }
}
package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.ConversationDTO;
import com.example.talentmarketplace.dto.CreateConversationDTO;
import com.example.talentmarketplace.entity.Business;
import com.example.talentmarketplace.entity.Conversation;
import com.example.talentmarketplace.entity.Developer;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.exception.ResourceNotFoundException;
import com.example.talentmarketplace.repository.BusinessRepository;
import com.example.talentmarketplace.repository.ConversationRepository;
import com.example.talentmarketplace.repository.DeveloperRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ConversationService {

    private final ConversationRepository conversationRepository;
    private final DeveloperRepository developerRepository;
    private final BusinessRepository businessRepository;
    private final UserService userService;

    @Autowired
    public ConversationService(
            ConversationRepository conversationRepository,
            DeveloperRepository developerRepository,
            BusinessRepository businessRepository,
            UserService userService) {
        this.conversationRepository = conversationRepository;
        this.developerRepository = developerRepository;
        this.businessRepository = businessRepository;
        this.userService = userService;
    }

    @Transactional
    public ConversationDTO createConversation(CreateConversationDTO createConversationDTO) {
        User currentUser = userService.getCurrentUser();
        if (currentUser == null) {
            throw new IllegalStateException("No authenticated user found");
        }

        Business business = businessRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Business profile not found for current user"));

        Developer developer = developerRepository.findById(createConversationDTO.getDeveloperId())
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found with id: " + createConversationDTO.getDeveloperId()));

        Conversation conversation = new Conversation();
        conversation.setBusiness(business);
        conversation.setDeveloper(developer);

        Conversation savedConversation = conversationRepository.save(conversation);
        return convertToDTO(savedConversation);
    }

    private ConversationDTO convertToDTO(Conversation conversation) {
        ConversationDTO conversationDTO = new ConversationDTO();
        conversationDTO.setId(conversation.getId());
        conversationDTO.setDeveloperId(conversation.getDeveloper().getId());
        conversationDTO.setBusinessId(conversation.getBusiness().getId());
        conversationDTO.setCreatedAt(conversation.getCreatedAt());
        conversationDTO.setUpdatedAt(conversation.getUpdatedAt());
        return conversationDTO;
    }
}
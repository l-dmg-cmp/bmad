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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ConversationService {

    private final ConversationRepository conversationRepository;
    private final DeveloperRepository developerRepository;
    private final BusinessRepository businessRepository;
    private final UserService userService;
    private final DeveloperService developerService;
    private final BusinessService businessService;

    @Autowired
    public ConversationService(
            ConversationRepository conversationRepository,
            DeveloperRepository developerRepository,
            BusinessRepository businessRepository,
            UserService userService,
            DeveloperService developerService,
            BusinessService businessService) {
        this.conversationRepository = conversationRepository;
        this.developerRepository = developerRepository;
        this.businessRepository = businessRepository;
        this.userService = userService;
        this.developerService = developerService;
        this.businessService = businessService;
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

    public List<ConversationDTO> getConversationsForCurrentUser() {
        User currentUser = userService.getCurrentUser();
        if (currentUser == null) {
            throw new IllegalStateException("No authenticated user found");
        }

        List<Conversation> conversations;
        
        // Check if user is a business or developer
        Optional<Business> business = businessRepository.findByUserId(currentUser.getId());
        if (business.isPresent()) {
            conversations = conversationRepository.findByBusinessIdOrderByUpdatedAtDesc(business.get().getId());
        } else {
            Optional<Developer> developer = developerRepository.findByUserId(currentUser.getId());
            if (developer.isPresent()) {
                conversations = conversationRepository.findByDeveloperIdOrderByUpdatedAtDesc(developer.get().getId());
            } else {
                throw new ResourceNotFoundException("No business or developer profile found for current user");
            }
        }

        return conversations.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private ConversationDTO convertToDTO(Conversation conversation) {
        return mapToDTO(conversation);
    }

    public ConversationDTO mapToDTO(Conversation conversation) {
        ConversationDTO conversationDTO = new ConversationDTO();
        conversationDTO.setId(conversation.getId());
        conversationDTO.setDeveloper(developerService.convertToDTO(conversation.getDeveloper()));
        conversationDTO.setBusiness(businessService.convertToDTO(conversation.getBusiness()));
        conversationDTO.setCreatedAt(conversation.getCreatedAt());
        conversationDTO.setUpdatedAt(conversation.getUpdatedAt());
        return conversationDTO;
    }
    public Page<Conversation> getAllConversations(Pageable pageable) {
        return conversationRepository.findAll(pageable);
    }
}
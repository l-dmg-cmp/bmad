package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.CreateMessageDTO;
import com.example.talentmarketplace.dto.MessageDTO;
import com.example.talentmarketplace.entity.Conversation;
import com.example.talentmarketplace.entity.Message;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.exception.ResourceNotFoundException;
import com.example.talentmarketplace.repository.ConversationRepository;
import com.example.talentmarketplace.repository.MessageRepository;
import com.example.talentmarketplace.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MessageService {

    private final MessageRepository messageRepository;
    private final ConversationRepository conversationRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    @Autowired
    public MessageService(MessageRepository messageRepository,
                         ConversationRepository conversationRepository,
                         UserRepository userRepository,
                         NotificationService notificationService) {
        this.messageRepository = messageRepository;
        this.conversationRepository = conversationRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    public MessageDTO createMessage(CreateMessageDTO createMessageDTO) {
        // Get current authenticated user
        String currentUserEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User sender = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Verify conversation exists
        Conversation conversation = conversationRepository.findById(createMessageDTO.getConversationId())
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found with id: " + createMessageDTO.getConversationId()));

        // Create message
        Message message = new Message();
        message.setConversation(conversation);
        message.setSenderId(sender.getId());
        message.setSenderType(sender.getClass().getSimpleName().toLowerCase());
        message.setBody(createMessageDTO.getBody());

        Message savedMessage = messageRepository.save(message);

        // Create a notification for the recipient
        User recipient = conversation.getDeveloper().getUser().getId().equals(sender.getId())
                ? conversation.getBusiness().getUser()
                : conversation.getDeveloper().getUser();
        String notificationMessage = "You have a new message from " + sender.getDisplayName();
        notificationService.createNotification(recipient, notificationMessage);

        return convertToDTO(savedMessage);
    }

    public List<MessageDTO> getMessagesByConversation(Long conversationId) {
        // Verify conversation exists
        conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found with id: " + conversationId));

        List<Message> messages = messageRepository.findByConversationIdOrderByCreatedAtAsc(conversationId);
        return messages.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public Page<MessageDTO> getMessagesByConversation(Long conversationId, Pageable pageable) {
        // Verify conversation exists
        conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found with id: " + conversationId));

        Page<Message> messages = messageRepository.findByConversationIdOrderByCreatedAtAsc(conversationId, pageable);
        return messages.map(this::convertToDTO);
    }

    private MessageDTO convertToDTO(Message message) {
        MessageDTO dto = new MessageDTO();
        dto.setId(message.getId());
        dto.setConversationId(message.getConversation().getId());
        dto.setSenderId(message.getSenderId());
        dto.setBody(message.getBody());
        dto.setCreatedAt(message.getCreatedAt());
        return dto;
    }
}
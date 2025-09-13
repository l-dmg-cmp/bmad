package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.ConversationDTO;
import com.example.talentmarketplace.dto.CreateConversationDTO;
import com.example.talentmarketplace.service.ConversationService;
import com.example.talentmarketplace.dto.MessageDTO;
import com.example.talentmarketplace.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController {

    private final ConversationService conversationService;
    private final MessageService messageService;

    @Autowired
    public ConversationController(ConversationService conversationService, MessageService messageService) {
        this.conversationService = conversationService;
        this.messageService = messageService;
    }

    @PostMapping
    public ResponseEntity<ConversationDTO> createConversation(@Valid @RequestBody CreateConversationDTO createConversationDTO) {
        ConversationDTO newConversation = conversationService.createConversation(createConversationDTO);
        return ResponseEntity.created(URI.create("/api/conversations/" + newConversation.getId())).body(newConversation);
    }

    @GetMapping
    public ResponseEntity<List<ConversationDTO>> getConversations() {
        List<ConversationDTO> conversations = conversationService.getConversationsForCurrentUser();
        return ResponseEntity.ok(conversations);
    }

    @GetMapping("/{id}/messages")
    public ResponseEntity<List<MessageDTO>> getConversationMessages(@PathVariable Long id) {
        List<MessageDTO> messages = messageService.getMessagesByConversation(id);
        return ResponseEntity.ok(messages);
    }
}
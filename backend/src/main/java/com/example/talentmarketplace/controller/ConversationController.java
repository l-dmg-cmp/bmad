package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.ConversationDTO;
import com.example.talentmarketplace.dto.CreateConversationDTO;
import com.example.talentmarketplace.service.ConversationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController {

    private final ConversationService conversationService;

    @Autowired
    public ConversationController(ConversationService conversationService) {
        this.conversationService = conversationService;
    }

    @PostMapping
    public ResponseEntity<ConversationDTO> createConversation(@Valid @RequestBody CreateConversationDTO createConversationDTO) {
        ConversationDTO newConversation = conversationService.createConversation(createConversationDTO);
        return ResponseEntity.created(URI.create("/api/conversations/" + newConversation.getId())).body(newConversation);
    }
}
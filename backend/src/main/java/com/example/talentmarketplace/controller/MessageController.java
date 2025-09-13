package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.CreateMessageDTO;
import com.example.talentmarketplace.dto.MessageDTO;
import com.example.talentmarketplace.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;

    @Autowired
    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping
    public ResponseEntity<MessageDTO> createMessage(@Valid @RequestBody CreateMessageDTO createMessageDTO) {
        MessageDTO newMessage = messageService.createMessage(createMessageDTO);
        return ResponseEntity.created(URI.create("/api/messages/" + newMessage.getId())).body(newMessage);
    }

    @GetMapping("/conversation/{conversationId}")
    public ResponseEntity<List<MessageDTO>> getMessagesByConversation(@PathVariable Long conversationId) {
        List<MessageDTO> messages = messageService.getMessagesByConversation(conversationId);
        return ResponseEntity.ok(messages);
    }
}
package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.CreateMessageDTO;
import com.example.talentmarketplace.dto.MessageDTO;
import com.example.talentmarketplace.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/conversations/{conversationId}/messages")
public class MessageController {

    private final MessageService messageService;

    @Autowired
    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping
    public ResponseEntity<MessageDTO> createMessage(
            @PathVariable Long conversationId,
            @Valid @RequestBody CreateMessageDTO createMessageDTO) {
        MessageDTO newMessage = messageService.createMessage(conversationId, createMessageDTO);
        return ResponseEntity.created(URI.create("/api/conversations/" + conversationId + "/messages/" + newMessage.getId()))
                .body(newMessage);
    }

    @GetMapping
    public ResponseEntity<List<MessageDTO>> getMessages(@PathVariable Long conversationId) {
        List<MessageDTO> messages = messageService.getMessagesByConversation(conversationId);
        return ResponseEntity.ok(messages);
    }

    @GetMapping("/paginated")
    public ResponseEntity<Page<MessageDTO>> getMessagesPaginated(
            @PathVariable Long conversationId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<MessageDTO> messages = messageService.getMessagesByConversation(conversationId, pageable);
        return ResponseEntity.ok(messages);
    }
}
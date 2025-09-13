package com.example.talentmarketplace.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class MessageDTO {
    private Long id;
    private Long conversationId;
    private Long senderId;
    private String body;
    private LocalDateTime createdAt;
}
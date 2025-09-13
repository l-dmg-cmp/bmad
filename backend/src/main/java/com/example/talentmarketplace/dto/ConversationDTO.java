package com.example.talentmarketplace.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class ConversationDTO {
    private Long id;
    private Long developerId;
    private Long businessId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
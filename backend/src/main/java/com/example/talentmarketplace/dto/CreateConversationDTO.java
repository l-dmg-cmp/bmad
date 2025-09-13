package com.example.talentmarketplace.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateConversationDTO {
    @NotNull(message = "Developer ID cannot be null")
    private Long developerId;
}
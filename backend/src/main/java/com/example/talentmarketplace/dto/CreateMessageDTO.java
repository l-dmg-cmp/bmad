package com.example.talentmarketplace.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateMessageDTO {
    @NotNull(message = "Conversation ID cannot be null")
    private Long conversationId;

    @NotBlank(message = "Message body cannot be blank")
    @JsonAlias({"content", "body"})
    private String body;
}
package com.example.talentmarketplace.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateMessageDTO {
    @NotBlank(message = "Message body cannot be blank")
    private String body;
}
package com.example.talentmarketplace.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateNotificationTokenDTO {
    @NotBlank(message = "Token cannot be blank")
    private String token;

    @NotBlank(message = "Platform cannot be blank")
    private String platform; // "ios", "android", "web"
}
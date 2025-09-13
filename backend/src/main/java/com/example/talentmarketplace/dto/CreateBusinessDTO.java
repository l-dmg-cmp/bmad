package com.example.talentmarketplace.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateBusinessDTO {
    @NotBlank(message = "Name cannot be blank")
    private String name;

    private String bio;

    private String location;

    private String profilePicture;

    private boolean notifications;

    private boolean invisible;
}
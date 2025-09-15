package com.example.talentmarketplace.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;

@Getter
@Setter
public class CreateDeveloperDTO {
    @NotBlank(message = "Name cannot be blank")
    private String name;

    @NotBlank(message = "Hero cannot be blank")
    private String hero;

    private String bio;

    private String location;

    private String profilePicture;

    private Set<String> specialties;

    private String roleLevel;

    private String roleType;
}
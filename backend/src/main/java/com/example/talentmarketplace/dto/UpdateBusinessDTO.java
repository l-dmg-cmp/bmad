package com.example.talentmarketplace.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateBusinessDTO {
    private String name;
    private String bio;
    private String location;
    private String profilePicture;
    private Boolean notifications;
    private Boolean invisible;
   private String companyWebsite;
}
package com.example.talentmarketplace.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BusinessDTO {
    private Long id;
    private String name;
    private String bio;
    private String location;
    private String logoUrl;
    private boolean notifications;
    private boolean invisible;
   private String companyWebsite;
}
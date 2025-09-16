package com.example.talentmarketplace.dto;

import com.example.talentmarketplace.entity.SearchStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;

@Getter
@Setter
public class UpdateDeveloperDTO {
    private String name;
    private String bio;
    private String location;
    private String profilePicture;
    private SearchStatus searchStatus;
    private Set<String> specialties;
    private String roleLevel;
    private String roleType;
    private String rate;
   private String linkedin;
   private String github;
   private String twitter;
}
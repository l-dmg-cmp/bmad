package com.example.talentmarketplace.dto;

import com.example.talentmarketplace.entity.SearchStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.Set;

@Getter
@Setter
public class DeveloperDTO {
    private Long id;
    private String name;
    private String bio;
    private String location;
    private String profilePicture;
    private SearchStatus searchStatus;
    private String roleLevel;
    private String roleType;
    private Set<String> specialties;
    private List<String> missingFields;
    private String rate;
}
package com.example.talentmarketplace.dto;

import com.example.talentmarketplace.entity.SearchStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateDeveloperDTO {
    private String name;
    private String bio;
    private String location;
    private String profilePicture;
    private SearchStatus searchStatus;
}
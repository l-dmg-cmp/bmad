package com.example.talentmarketplace.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationSettingsDTO {

    @NotNull
    private Boolean newMessages;

    @NotNull
    private Boolean hiringRequests;
}
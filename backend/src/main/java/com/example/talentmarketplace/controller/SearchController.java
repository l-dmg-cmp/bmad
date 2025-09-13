package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.BusinessDTO;
import com.example.talentmarketplace.service.BusinessService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/search")
public class SearchController {

    private final BusinessService businessService;

    @Autowired
    public SearchController(BusinessService businessService) {
        this.businessService = businessService;
    }

    @GetMapping("/businesses")
    public ResponseEntity<Page<BusinessDTO>> searchBusinesses(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String industry,
            Pageable pageable) {
        return ResponseEntity.ok(businessService.searchBusinesses(name, industry, pageable));
    }
}
package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.BusinessDTO;
import com.example.talentmarketplace.dto.CreateBusinessDTO;
import com.example.talentmarketplace.dto.UpdateBusinessDTO;
import com.example.talentmarketplace.service.BusinessService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

@RestController
@RequestMapping("/api/businesses")
public class BusinessController {

    private final BusinessService businessService;

    @Autowired
    public BusinessController(BusinessService businessService) {
        this.businessService = businessService;
    }

    @GetMapping("/search")
    public Page<BusinessDTO> searchBusinesses(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String location,
            Pageable pageable
    ) {
        return businessService.searchBusinesses(name, location, pageable);
    }

    @PostMapping
    public ResponseEntity<BusinessDTO> createBusiness(@Valid @RequestBody CreateBusinessDTO createBusinessDTO) {
        BusinessDTO newBusiness = businessService.createBusiness(createBusinessDTO);
        return ResponseEntity.created(URI.create("/api/businesses/" + newBusiness.getId())).body(newBusiness);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BusinessDTO> getBusinessById(@PathVariable Long id) {
        return ResponseEntity.ok(businessService.getBusinessById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BusinessDTO> updateBusiness(@PathVariable Long id, @RequestBody UpdateBusinessDTO updateBusinessDTO) {
        return ResponseEntity.ok(businessService.updateBusiness(id, updateBusinessDTO));
    }

}
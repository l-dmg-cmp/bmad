package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.CreateDeveloperDTO;
import com.example.talentmarketplace.dto.DeveloperDTO;
import com.example.talentmarketplace.dto.UpdateDeveloperDTO;
import com.example.talentmarketplace.service.DeveloperService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/developers")
public class DeveloperController {

    private final DeveloperService developerService;

    @Autowired
    public DeveloperController(DeveloperService developerService) {
        this.developerService = developerService;
    }

    @GetMapping("/search")
    public Page<DeveloperDTO> searchDevelopers(
            @RequestParam(name = "query", required = false) String query,
            @RequestParam(required = false) List<String> roleLevels,
            @RequestParam(required = false) List<String> roleTypes,
            @RequestParam(required = false) List<String> specialties,
            @RequestParam(required = false) String location,
           @RequestParam(required = false) String searchStatus,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        return developerService.searchDevelopers(query, roleLevels, roleTypes, specialties, location, PageRequest.of(page, size), searchStatus);
    }

    @GetMapping("/{id}")
    public ResponseEntity<DeveloperDTO> getDeveloperById(@PathVariable Long id) {
        return ResponseEntity.ok(developerService.getDeveloperById(id));
    }

    @PostMapping
    public ResponseEntity<DeveloperDTO> createDeveloper(@Valid @RequestBody CreateDeveloperDTO createDeveloperDTO) {
        DeveloperDTO newDeveloper = developerService.createDeveloper(createDeveloperDTO);
        return ResponseEntity.created(URI.create("/api/developers/" + newDeveloper.getId())).body(newDeveloper);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DeveloperDTO> updateDeveloper(@PathVariable Long id, @RequestBody UpdateDeveloperDTO updateDeveloperDTO) {
        return ResponseEntity.ok(developerService.updateDeveloper(id, updateDeveloperDTO));
    }
}
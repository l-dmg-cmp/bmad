package com.example.talentmarketplace.controller;

import com.example.talentmarketplace.dto.CreateDeveloperDTO;
import com.example.talentmarketplace.dto.DeveloperDTO;
import com.example.talentmarketplace.dto.UpdateDeveloperDTO;
import com.example.talentmarketplace.service.DeveloperService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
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

    @GetMapping
    public List<DeveloperDTO> getAllDevelopers(
            @RequestParam(required = false) List<String> roleLevels,
            @RequestParam(required = false) List<String> roleTypes,
            @RequestParam(required = false) List<String> specialties,
            @RequestParam(required = false) String location
    ) {
        if (roleLevels != null || roleTypes != null || specialties != null || location != null) {
            return developerService.getDevelopersByCriteria(roleLevels, roleTypes, specialties, location);
        } else {
            return developerService.getAllDevelopers();
        }
    }

    @GetMapping("/search")
    public List<DeveloperDTO> searchDevelopers(@RequestParam("query") String query) {
        return developerService.searchDevelopers(query);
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
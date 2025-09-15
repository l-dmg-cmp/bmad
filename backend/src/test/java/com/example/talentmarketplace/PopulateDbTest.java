package com.example.talentmarketplace;

import com.example.talentmarketplace.dto.CreateBusinessDTO;
import com.example.talentmarketplace.dto.CreateDeveloperDTO;
import com.example.talentmarketplace.dto.RegisterRequest;
import com.example.talentmarketplace.service.AuthService;
import com.example.talentmarketplace.service.BusinessService;
import com.example.talentmarketplace.service.DeveloperService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;

@SpringBootTest
public class PopulateDbTest {

    @Autowired
    private AuthService authService;

    @Autowired
    private DeveloperService developerService;

    @Autowired
    private BusinessService businessService;

    @Autowired
    private UserDetailsService userDetailsService;

    @Test
    void populateDatabase() {
        // Create Developer
        RegisterRequest devRequest = new RegisterRequest();
        devRequest.setEmail("testdev@example.com");
        devRequest.setPassword("password");
        devRequest.setPasswordConfirmation("password");
        devRequest.setUserType(com.example.talentmarketplace.entity.UserType.DEVELOPER);
        authService.register(devRequest);

        UserDetails devDetails = userDetailsService.loadUserByUsername("testdev@example.com");
        SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(devDetails, null, devDetails.getAuthorities()));

        CreateDeveloperDTO devDto = new CreateDeveloperDTO();
        devDto.setName("Test Developer");
        devDto.setHero("Passionate Developer");
        devDto.setBio("A passionate developer looking for new opportunities.");
        devDto.setLocation("San Francisco");
        developerService.createDeveloper(devDto);

        // Create Business
        RegisterRequest bizRequest = new RegisterRequest();
        bizRequest.setEmail("testbiz@example.com");
        bizRequest.setPassword("password");
        bizRequest.setPasswordConfirmation("password");
        bizRequest.setUserType(com.example.talentmarketplace.entity.UserType.BUSINESS);
        authService.register(bizRequest);

        UserDetails bizDetails = userDetailsService.loadUserByUsername("testbiz@example.com");
        SecurityContextHolder.getContext().setAuthentication(new UsernamePasswordAuthenticationToken(bizDetails, null, bizDetails.getAuthorities()));

        CreateBusinessDTO bizDto = new CreateBusinessDTO();
        bizDto.setName("Test Company");
        bizDto.setBio("A great place to work.");
        businessService.createBusiness(bizDto);
    }
}
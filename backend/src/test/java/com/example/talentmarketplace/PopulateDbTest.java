package com.example.talentmarketplace;

import com.example.talentmarketplace.dto.CreateBusinessDTO;
import com.example.talentmarketplace.dto.CreateDeveloperDTO;
import com.example.talentmarketplace.dto.RegisterRequest;
import com.example.talentmarketplace.service.AuthService;
import com.example.talentmarketplace.repository.BusinessRepository;
import com.example.talentmarketplace.repository.DeveloperRepository;
import com.example.talentmarketplace.repository.NotificationTokenRepository;
import com.example.talentmarketplace.repository.UserRepository;
import com.example.talentmarketplace.service.BusinessService;
import com.example.talentmarketplace.service.DeveloperService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.test.annotation.DirtiesContext;

import org.springframework.transaction.annotation.Transactional;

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

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DeveloperRepository developerRepository;

    @Autowired
    private BusinessRepository businessRepository;

    @Autowired
    private NotificationTokenRepository notificationTokenRepository;

    @BeforeEach
    void setUp() {
        notificationTokenRepository.deleteAll();
        developerRepository.deleteAll();
        businessRepository.deleteAll();
        userRepository.deleteAll();
    }

    @Test
    @Transactional
    void populateDatabase() {
        // Create Developer
        RegisterRequest devRequest = new RegisterRequest();
        devRequest.setEmail("testdev@example.com");
        devRequest.setPassword("password");
        devRequest.setPasswordConfirmation("password");
        devRequest.setUserType(com.example.talentmarketplace.entity.UserType.DEVELOPER);
        devRequest.setFirstName("Test");
        devRequest.setLastName("Developer");
        authService.register(devRequest);

        // Create Business
        RegisterRequest bizRequest = new RegisterRequest();
        bizRequest.setEmail("testbiz@example.com");
        bizRequest.setPassword("password");
        bizRequest.setPasswordConfirmation("password");
        bizRequest.setUserType(com.example.talentmarketplace.entity.UserType.BUSINESS);
        bizRequest.setCompanyName("Test Company");
        authService.register(bizRequest);
    }
}
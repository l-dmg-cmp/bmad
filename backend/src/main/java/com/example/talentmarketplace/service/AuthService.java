package com.example.talentmarketplace.service;

import com.example.talentmarketplace.dto.LoginRequest;
import com.example.talentmarketplace.dto.LoginResponse;
import com.example.talentmarketplace.dto.RegisterRequest;
import com.example.talentmarketplace.entity.User;
import com.example.talentmarketplace.exception.UserAlreadyExistsException;
import com.example.talentmarketplace.repository.UserRepository;
import com.example.talentmarketplace.security.JwtTokenUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenUtil jwtTokenUtil;

    @Autowired
    private TokenBlacklistService tokenBlacklistService;

    @Autowired
    private DeveloperService developerService;

    @Autowired
    private BusinessService businessService;

    @Autowired
    private com.example.talentmarketplace.repository.DeveloperRepository developerRepository;

    @Autowired
    private com.example.talentmarketplace.repository.BusinessRepository businessRepository;

    public LoginResponse login(LoginRequest loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getEmail(),
                            loginRequest.getPassword()
                    )
            );

            User user = userRepository.findByEmail(loginRequest.getEmail())
                    .orElseThrow(() -> new BadCredentialsException("User not found"));

            if (user.isSuspended()) {
                throw new BadCredentialsException("User account is suspended");
            }

            String token = jwtTokenUtil.generateToken(
                    user.getEmail(),
                    user.getId(),
                    user.isAdmin()
            );

            Long profileId = null;
            if (user.getUserType() == com.example.talentmarketplace.entity.UserType.DEVELOPER) {
                profileId = developerRepository.findByUserId(user.getId()).map(com.example.talentmarketplace.entity.Developer::getId).orElse(null);
            } else if (user.getUserType() == com.example.talentmarketplace.entity.UserType.BUSINESS) {
                profileId = businessRepository.findByUserId(user.getId()).map(com.example.talentmarketplace.entity.Business::getId).orElse(null);
            }

            return new LoginResponse(
                    token,
                    user.getId(),
                    user.getEmail(),
                    user.getUserType().name().toLowerCase(),
                    user.isSuspended(),
                    profileId
            );

        } catch (Exception e) {
            throw new BadCredentialsException("Invalid credentials");
        }
    }

    @Transactional
    public LoginResponse register(RegisterRequest registerRequest) {
        org.slf4j.Logger logger = org.slf4j.LoggerFactory.getLogger(AuthService.class);
        logger.info("Registering user with request: {}", registerRequest);
        // Validate password confirmation
        if (!registerRequest.getPassword().equals(registerRequest.getPasswordConfirmation())) {
            throw new IllegalArgumentException("Passwords do not match");
        }

        // Check if user already exists
        Optional<User> existingUser = userRepository.findByEmail(registerRequest.getEmail());
        if (existingUser.isPresent()) {
            throw new UserAlreadyExistsException("User with this email already exists");
        }

        // Create new user
        User user = new User();
        user.setEmail(registerRequest.getEmail());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setAdmin(false);
        user.setSuspended(false);
        
        // Set user type
        if (registerRequest.getUserType() != null) {
            user.setUserType(registerRequest.getUserType());
            if (registerRequest.getUserType() == com.example.talentmarketplace.entity.UserType.ADMIN) {
                user.setAdmin(true);
            }
        }

        // Generate referral code if not provided
        if (registerRequest.getReferralCode() != null && !registerRequest.getReferralCode().trim().isEmpty()) {
            user.setReferralCode(registerRequest.getReferralCode());
        } else {
            user.setReferralCode(generateReferralCode());
        }

        userRepository.save(user);

        if (user.getUserType() == com.example.talentmarketplace.entity.UserType.DEVELOPER) {
            developerService.createDeveloperProfile(user, registerRequest);
        } else if (user.getUserType() == com.example.talentmarketplace.entity.UserType.BUSINESS) {
            businessService.createBusinessProfile(user, registerRequest);
        }

        // Generate JWT token
        String token = jwtTokenUtil.generateToken(
                user.getEmail(),
                user.getId(),
                user.isAdmin()
        );

        // This part already creates the profile, so the user.getDeveloper() should not be null.
        // The existing logic is likely sufficient here, but we can make it safer.
        Long profileId = null;
        if (user.getUserType() == com.example.talentmarketplace.entity.UserType.DEVELOPER) {
            profileId = developerRepository.findByUserId(user.getId()).map(com.example.talentmarketplace.entity.Developer::getId).orElse(null);
        } else if (user.getUserType() == com.example.talentmarketplace.entity.UserType.BUSINESS) {
            profileId = businessRepository.findByUserId(user.getId()).map(com.example.talentmarketplace.entity.Business::getId).orElse(null);
        }

        return new LoginResponse(
                token,
                user.getId(),
                user.getEmail(),
                user.getUserType().name().toLowerCase(),
                user.isSuspended(),
                profileId
        );
    }

    public void logout(String token) {
        // Remove "Bearer " prefix if present
        if (token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        
        System.out.println("AuthService.logout - Processing token: " + token.substring(0, Math.min(20, token.length())) + "...");
        
        // Get token expiry date from JWT
        java.time.LocalDateTime expiryDate = jwtTokenUtil.getExpirationDateFromToken(token)
                .toInstant()
                .atZone(java.time.ZoneId.systemDefault())
                .toLocalDateTime();
        
        System.out.println("AuthService.logout - Token expiry date: " + expiryDate);
        
        // Add token to blacklist
        tokenBlacklistService.blacklistToken(token, expiryDate);
        System.out.println("AuthService.logout - Token added to blacklist successfully");
    }

    private String generateReferralCode() {
        return UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
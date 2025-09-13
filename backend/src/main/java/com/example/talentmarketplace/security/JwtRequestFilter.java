package com.example.talentmarketplace.security;

import com.example.talentmarketplace.service.TokenBlacklistService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Component
public class JwtRequestFilter extends OncePerRequestFilter {

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private JwtTokenUtil jwtTokenUtil;

    @Autowired
    private TokenBlacklistService tokenBlacklistService;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {

        final String requestTokenHeader = request.getHeader("Authorization");

        String username = null;
        String jwtToken = null;

        // JWT Token is in the form "Bearer token". Remove Bearer word and get only the Token
        if (requestTokenHeader != null && requestTokenHeader.startsWith("Bearer ")) {
            jwtToken = requestTokenHeader.substring(7);
            logger.info("Extracted JWT Token: " + jwtToken.substring(0, Math.min(20, jwtToken.length())) + "...");
            try {
                username = jwtTokenUtil.getUsernameFromToken(jwtToken);
                logger.info("JWT Token received. Username: " + username);
            } catch (IllegalArgumentException e) {
                logger.error("Unable to get JWT Token");
            } catch (Exception e) {
                logger.error("JWT Token has expired or is invalid", e);
            }
        } else {
            logger.warn("JWT Token does not begin with Bearer String");
        }

        // Once we get the token validate it.
        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {

            UserDetails userDetails = this.userDetailsService.loadUserByUsername(username);

            // Check if token is blacklisted first
            boolean isBlacklisted = tokenBlacklistService.isTokenBlacklisted(jwtToken);
            logger.info("Token blacklist check - Token: " + jwtToken.substring(0, Math.min(20, jwtToken.length())) + "..., Is blacklisted: " + isBlacklisted);
            
            boolean isTokenValid = jwtTokenUtil.validateToken(jwtToken, userDetails);
            logger.info("Token validation check - Is valid: " + isTokenValid);

            // if token is valid and not blacklisted configure Spring Security to manually set authentication
            if (isBlacklisted) {
                logger.warn("JWT Token validation failed: Token is blacklisted");
                response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "Token is blacklisted");
                return;
            }

            if (isTokenValid) {
                logger.info("JWT Token is valid and not blacklisted. Setting authentication context.");

                // Extract isAdmin claim and add ROLE_ADMIN if true
                Boolean isAdmin = jwtTokenUtil.getIsAdminFromToken(jwtToken);
                List<GrantedAuthority> authorities = new ArrayList<>(userDetails.getAuthorities());
                if (isAdmin != null && isAdmin) {
                    authorities.add(new SimpleGrantedAuthority("ROLE_ADMIN"));
                }

                UsernamePasswordAuthenticationToken usernamePasswordAuthenticationToken = new UsernamePasswordAuthenticationToken(
                        userDetails, null, authorities);
                usernamePasswordAuthenticationToken
                        .setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(usernamePasswordAuthenticationToken);
                logger.info("Authentication context set for user: " + username);
            } else {
                logger.warn("JWT Token validation failed: Token is invalid");
            }
        }
        chain.doFilter(request, response);
    }
}
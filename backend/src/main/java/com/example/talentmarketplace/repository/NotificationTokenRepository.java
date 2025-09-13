package com.example.talentmarketplace.repository;

import com.example.talentmarketplace.entity.NotificationToken;
import com.example.talentmarketplace.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NotificationTokenRepository extends JpaRepository<NotificationToken, Long> {
    Optional<NotificationToken> findByToken(String token);
    List<NotificationToken> findByUser(User user);
    void deleteByToken(String token);
}
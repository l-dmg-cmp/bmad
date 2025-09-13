package com.example.talentmarketplace.repository;

import com.example.talentmarketplace.entity.Developer;
import com.example.talentmarketplace.entity.SearchStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeveloperRepository extends JpaRepository<Developer, Long>, JpaSpecificationExecutor<Developer> {
    
    // Find all developers excluding those with INVISIBLE status
    List<Developer> findBySearchStatusNot(SearchStatus searchStatus);
    
    // Find by user ID (for current user profile)
    Optional<Developer> findByUserId(Long userId);

    @Query(value = "SELECT * FROM developers WHERE to_tsvector('english', hero || ' ' || bio) @@ to_tsquery('english', :query)", nativeQuery = true)
    List<Developer> searchByHeroAndBio(@Param("query") String query);
}
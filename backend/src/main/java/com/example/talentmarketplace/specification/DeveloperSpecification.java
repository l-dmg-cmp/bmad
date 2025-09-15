package com.example.talentmarketplace.specification;

import com.example.talentmarketplace.entity.Developer;
import com.example.talentmarketplace.entity.RoleLevel;
import com.example.talentmarketplace.entity.RoleType;
import com.example.talentmarketplace.entity.Specialty;
import jakarta.persistence.criteria.*;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

public class DeveloperSpecification {

    public static Specification<Developer> getDevelopersByCriteria(
            String query,
            List<String> roleLevels,
            List<String> roleTypes,
            List<String> specialties,
            String location
    ) {
        return (root, criteriaQuery, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Filter by Query
            if (query != null && !query.isEmpty()) {
                String likePattern = "%" + query.toLowerCase() + "%";
                predicates.add(criteriaBuilder.or(
                        criteriaBuilder.like(criteriaBuilder.lower(root.get("hero")), likePattern),
                        criteriaBuilder.like(criteriaBuilder.lower(root.get("bio")), likePattern)
                ));
            }

            // Filter by Role Level
            if (roleLevels != null && !roleLevels.isEmpty()) {
                Join<Developer, RoleLevel> roleLevelJoin = root.join("roleLevel");
                predicates.add(roleLevelJoin.get("name").in(roleLevels));
            }

            // Filter by Role Type
            if (roleTypes != null && !roleTypes.isEmpty()) {
                Join<Developer, RoleType> roleTypeJoin = root.join("roleType");
                predicates.add(roleTypeJoin.get("name").in(roleTypes));
            }

            // Filter by Specialties
            if (specialties != null && !specialties.isEmpty()) {
                Join<Developer, Specialty> specialtyJoin = root.join("specialties");
                predicates.add(specialtyJoin.get("name").in(specialties));
            }

            // Filter by Location
            if (location != null && !location.isEmpty()) {
                predicates.add(criteriaBuilder.like(root.get("location"), "%" + location + "%"));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}
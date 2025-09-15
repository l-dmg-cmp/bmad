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
                List<Predicate> roleLevelPredicates = new ArrayList<>();
                for (String level : roleLevels) {
                    roleLevelPredicates.add(criteriaBuilder.isTrue(roleLevelJoin.get(level)));
                }
                predicates.add(criteriaBuilder.or(roleLevelPredicates.toArray(new Predicate[0])));
            }

            // Filter by Role Type
            if (roleTypes != null && !roleTypes.isEmpty()) {
                Join<Developer, RoleType> roleTypeJoin = root.join("roleType");
                List<Predicate> roleTypePredicates = new ArrayList<>();
                for (String type : roleTypes) {
                    roleTypePredicates.add(criteriaBuilder.isTrue(roleTypeJoin.get(type)));
                }
                predicates.add(criteriaBuilder.or(roleTypePredicates.toArray(new Predicate[0])));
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
package com.example.talentmarketplace.specification;

import com.example.talentmarketplace.entity.Developer;
import com.example.talentmarketplace.entity.RoleLevel;
import com.example.talentmarketplace.entity.RoleType;
import com.example.talentmarketplace.entity.Specialty;
import jakarta.persistence.criteria.*;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class DeveloperSpecification {

    public static Specification<Developer> getDevelopersByCriteria(
            String query,
            List<String> roleLevels,
            List<String> roleTypes,
            List<String> specialties,
            String location,
           String searchStatus
    ) {
        return (root, criteriaQuery, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Filter by Query
            if (query != null && !query.isEmpty()) {
                String likePattern = "%" + query.toLowerCase() + "%";
                Join<Developer, Specialty> specialtyJoin = root.join("specialties", JoinType.LEFT);
                predicates.add(criteriaBuilder.or(
                        criteriaBuilder.like(criteriaBuilder.lower(root.get("hero")), likePattern),
                        criteriaBuilder.like(criteriaBuilder.lower(root.get("bio")), likePattern),
                        criteriaBuilder.like(criteriaBuilder.lower(specialtyJoin.get("name")), likePattern)
                ));
            }

            // Filter by Role Level
            if (roleLevels != null && !roleLevels.isEmpty()) {
                Join<Developer, RoleLevel> roleLevelJoin = root.join("roleLevel");
                CriteriaBuilder.In<String> inClause = criteriaBuilder.in(criteriaBuilder.lower(roleLevelJoin.get("name")));
                roleLevels.forEach(level -> inClause.value(level.toLowerCase()));
                predicates.add(inClause);
            }

            // Filter by Role Type
            if (roleTypes != null && !roleTypes.isEmpty()) {
                Join<Developer, RoleType> roleTypeJoin = root.join("roleType");
                CriteriaBuilder.In<String> inClause = criteriaBuilder.in(criteriaBuilder.lower(roleTypeJoin.get("name")));
                roleTypes.forEach(type -> inClause.value(type.toLowerCase()));
                predicates.add(inClause);
            }

            // Filter by Specialties
            if (specialties != null && !specialties.isEmpty()) {
                Join<Developer, Specialty> specialtyJoin = root.join("specialties");
                CriteriaBuilder.In<String> inClause = criteriaBuilder.in(criteriaBuilder.lower(specialtyJoin.get("name")));
                specialties.forEach(specialty -> inClause.value(specialty.toLowerCase()));
                predicates.add(inClause);
            }

            // Filter by Location
            if (location != null && !location.isEmpty()) {
                predicates.add(criteriaBuilder.like(criteriaBuilder.lower(root.get("location")), "%" + location.toLowerCase() + "%"));
            }

           // Filter by Search Status
           if (searchStatus != null && !searchStatus.isEmpty()) {
               predicates.add(criteriaBuilder.equal(root.get("searchStatus"), com.example.talentmarketplace.entity.SearchStatus.valueOf(searchStatus.toUpperCase())));
           }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}
package com.example.talentmarketplace.specification;

import com.example.talentmarketplace.entity.Business;
import org.springframework.data.jpa.domain.Specification;

public class BusinessSpecification {

    public static Specification<Business> nameContains(String name) {
        return (root, query, criteriaBuilder) -> {
            if (name == null || name.isEmpty()) {
                return criteriaBuilder.conjunction();
            }
            return criteriaBuilder.like(criteriaBuilder.lower(root.get("name")), "%" + name.toLowerCase() + "%");
        };
    }

    public static Specification<Business> locationContains(String location) {
        return (root, query, criteriaBuilder) -> {
            if (location == null || location.isEmpty()) {
                return criteriaBuilder.conjunction();
            }
            return criteriaBuilder.like(criteriaBuilder.lower(root.get("location")), "%" + location.toLowerCase() + "%");
        };
    }

    public static Specification<Business> isVisible() {
        return (root, query, criteriaBuilder) -> criteriaBuilder.isFalse(root.get("invisible"));
    }
}
package com.example.talentmarketplace.specification;

import com.example.talentmarketplace.entity.Business;
import org.springframework.data.jpa.domain.Specification;

public class BusinessSpecification {

    public static Specification<Business> nameContains(String name) {
        return (root, query, criteriaBuilder) -> {
            if (name == null || name.isEmpty()) {
                return criteriaBuilder.conjunction();
            }
            return criteriaBuilder.like(root.get("name"), "%" + name + "%");
        };
    }

    public static Specification<Business> industryContains(String industry) {
        return (root, query, criteriaBuilder) -> {
            if (industry == null || industry.isEmpty()) {
                return criteriaBuilder.conjunction();
            }
            return criteriaBuilder.like(root.get("industry"), "%" + industry + "%");
        };
    }

    public static Specification<Business> isVisible() {
        return (root, query, criteriaBuilder) -> criteriaBuilder.isFalse(root.get("invisible"));
    }
}
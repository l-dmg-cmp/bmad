package com.example.talentmarketplace.specification;

import com.example.talentmarketplace.entity.Business;
import org.springframework.data.jpa.domain.Specification;

public class BusinessSpecification {

    public static Specification<Business> nameContains(String name) {
        return (root, query, criteriaBuilder) ->
                name == null ? criteriaBuilder.conjunction() : criteriaBuilder.like(criteriaBuilder.lower(root.get("name")), "%" + name.toLowerCase() + "%");
    }

    public static Specification<Business> industryContains(String industry) {
        return (root, query, criteriaBuilder) ->
                industry == null ? criteriaBuilder.conjunction() : criteriaBuilder.like(criteriaBuilder.lower(root.get("industry")), "%" + industry.toLowerCase() + "%");
    }
}
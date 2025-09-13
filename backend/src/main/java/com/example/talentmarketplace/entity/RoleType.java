package com.example.talentmarketplace.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "role_types")
@Getter
@Setter
public class RoleType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private boolean partTimeContract;
    private boolean fullTimeContract;
    private boolean fullTimeEmployment;

    @OneToOne
    @JoinColumn(name = "developer_id")
    private Developer developer;
}
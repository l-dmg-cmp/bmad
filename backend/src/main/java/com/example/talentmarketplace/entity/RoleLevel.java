package com.example.talentmarketplace.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "role_levels")
@Getter
@Setter
public class RoleLevel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private boolean junior;
    private boolean mid;
    private boolean senior;

    @OneToOne
    @JoinColumn(name = "developer_id")
    private Developer developer;
}
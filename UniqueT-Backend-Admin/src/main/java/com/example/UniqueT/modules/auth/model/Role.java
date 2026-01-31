package com.example.UniqueT.modules.auth.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;


@Entity
@Table(name = "roles")
@Getter @Setter
public class Role extends BaseEntity {

    @Column(nullable = false, unique = true)
    private String roleName;

    @Column(columnDefinition = "TEXT")
    private String permissions; // JSON
}

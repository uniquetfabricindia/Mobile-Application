package com.example.UniqueT.modules.auth.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;


@Entity
@Table(name = "admins")
@Getter @Setter
public class Admin extends BaseEntity {

    private String name;

    @Column(unique = true)
    private String email;

    private String password;

    @ManyToOne
    @JoinColumn(name = "role_id")
    private Role role;
}

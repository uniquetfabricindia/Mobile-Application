package com.example.UniqueT.modules.user.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;


@Entity
@Table(name = "users")
@Getter @Setter
public class User extends BaseEntity {

    private String name;

    @Column(unique = true)
    private String email;

    private String phoneNumber;

    private boolean isBlocked;
}

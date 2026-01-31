package com.example.UniqueT.modules.auth.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;


@Entity
@Table(name = "activity_logs")
@Getter @Setter
public class ActivityLog extends BaseEntity {

    @ManyToOne
    private Role role; // matches ERD relation

    private String action;
}

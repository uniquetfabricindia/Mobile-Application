package com.example.UniqueT.modules.cms.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;


@Entity
@Table(name = "collections")
@Getter @Setter
public class Collection extends BaseEntity {

    private String name;

    @Column(columnDefinition = "TEXT")
    private String rules; // JSON

    private boolean isHomepage;
}

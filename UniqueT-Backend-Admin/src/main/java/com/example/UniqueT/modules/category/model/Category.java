package com.example.UniqueT.modules.category.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;


@Entity
@Table(name = "categories")
@Getter @Setter
public class Category extends BaseEntity {

    private String name;

    private String description;

    private String slug;

    @ManyToOne
    @JoinColumn(name = "parent_id")
    private Category parent;
}

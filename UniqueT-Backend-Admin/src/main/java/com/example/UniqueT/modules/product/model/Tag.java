package com.example.UniqueT.modules.product.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;

@Entity
@Table(name = "tags")
@Getter
@Setter
public class Tag extends BaseEntity {
    private String name;
}

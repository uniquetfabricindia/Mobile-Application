package com.example.UniqueT.modules.product.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;
import com.example.UniqueT.modules.product.enums.ProductStatus;
import com.example.UniqueT.modules.category.model.Category;
import com.example.UniqueT.modules.product.model.Tag;
import java.util.Set;
import java.util.HashSet;
import java.math.*;

@Entity
@Table(name = "products")
@Getter @Setter
public class Product extends BaseEntity {

    private String name;
    
    private BigDecimal price;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    private ProductStatus status;

    @ManyToOne
    private Category category;

    @ManyToMany
    @JoinTable(
        name = "product_tags",
        joinColumns = @JoinColumn(name = "product_id"),
        inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    private Set<Tag> tags = new HashSet<>();

    @Column(nullable = false, columnDefinition = "BOOLEAN DEFAULT false")
    private Boolean isDeleted = false;
}

package com.example.UniqueT.modules.product.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;
import com.example.UniqueT.modules.product.model.Product;


@Entity
@Table(name = "product_images")
@Getter @Setter
public class ProductImage extends BaseEntity {

    @ManyToOne
    private Product product;

    private String imageUrl;

    @Column(columnDefinition = "TEXT")
    private String imageBase64;

    private boolean isPrimary;
}

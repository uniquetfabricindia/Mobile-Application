package com.example.UniqueT.modules.product.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;
import com.example.UniqueT.modules.product.model.Product;


@Entity
@Table(name = "product_variants")
@Getter @Setter
public class ProductVariant extends BaseEntity {

    @ManyToOne
    private Product product;

    private String size;
    private String color;
    private String fabric;

    @Column(unique = true)
    private String sku;

    private Double price;
    private Double mrp;
    private Integer stock;
}

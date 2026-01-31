package com.example.UniqueT.modules.order.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;
import com.example.UniqueT.modules.product.model.ProductVariant;


@Entity
@Table(name = "order_items")
@Getter @Setter
public class OrderItem extends BaseEntity {

    @ManyToOne
    private Order order;

    @ManyToOne
    private ProductVariant productVariant;

    private Integer quantity;
    private Double price;
}

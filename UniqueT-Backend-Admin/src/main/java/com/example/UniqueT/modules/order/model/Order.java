package com.example.UniqueT.modules.order.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;
import com.example.UniqueT.modules.order.enums.OrderStatus;


@Entity
@Table(name = "orders")
@Getter @Setter
public class Order extends BaseEntity {

    @Column(name = "user_id")
    private Long userId;

    private Double totalAmount;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    private String paymentStatus;
}

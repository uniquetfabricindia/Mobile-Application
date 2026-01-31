package com.example.UniqueT.modules.order.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;
import com.example.UniqueT.modules.order.enums.OrderStatus;
import com.example.UniqueT.modules.user.model.User;


@Entity
@Table(name = "orders")
@Getter @Setter
public class Order extends BaseEntity {

    @ManyToOne
    private User user;

    private Double totalAmount;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    private String paymentStatus;
}

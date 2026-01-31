package com.example.UniqueT.modules.order.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;

@Entity
@Table(name = "payments")
@Getter @Setter
public class Payment extends BaseEntity {

    @OneToOne
    private Order order;

    private String method;

    @Column(unique = true)
    private String transactionId;

    private String status;
}

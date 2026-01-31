package com.example.UniqueT.modules.coupon.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import com.example.UniqueT.common.BaseEntity;
import com.example.UniqueT.modules.coupon.enums.DiscountType;
import java.time.LocalDate;

@Entity
@Table(name = "coupons")
@Getter @Setter
public class Coupon extends BaseEntity {

    @Column(unique = true)
    private String code;

    @Enumerated(EnumType.STRING)
    private DiscountType discountType;

    private Double discountValue;

    private LocalDate startDate;
    private LocalDate endDate;

    private Integer usageLimit;
}

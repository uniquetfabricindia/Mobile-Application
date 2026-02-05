package com.example.UniqueT.modules.product.mapper;

import com.example.UniqueT.modules.product.dto.response.*;
import com.example.UniqueT.modules.product.model.Product;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public ProductResponse toResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .status(product.getStatus().name())
                .build();
    }
}

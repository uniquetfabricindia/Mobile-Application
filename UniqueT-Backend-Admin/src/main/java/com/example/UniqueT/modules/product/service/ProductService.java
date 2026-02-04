package com.example.UniqueT.modules.product.service;

import com.example.UniqueT.modules.product.dto.request.CreateProductRequest;
import com.example.UniqueT.modules.product.dto.response.ProductResponse;

public interface ProductService {
    ProductResponse createProduct(CreateProductRequest request);
}

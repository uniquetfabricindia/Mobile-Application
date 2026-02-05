package com.example.UniqueT.modules.product.service;

import com.example.UniqueT.modules.product.dto.request.*;
import com.example.UniqueT.modules.product.dto.response.*;

public interface ProductService {
    ProductResponse createProduct(CreateProductRequest request);
    ProductResponse updateProduct(Long productId, UpdateProductRequest request);
}

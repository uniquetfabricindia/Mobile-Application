package com.example.UniqueT.modules.product.service.impl;

import com.example.UniqueT.modules.product.dto.request.*;
import com.example.UniqueT.modules.product.dto.response.*;
import com.example.UniqueT.modules.product.mapper.*;
import com.example.UniqueT.modules.product.model.Product;
import com.example.UniqueT.modules.product.repository.ProductRepository;
import com.example.UniqueT.modules.product.service.ProductService;
import com.example.UniqueT.modules.product.enums.ProductStatus;

import com.example.UniqueT.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.example.UniqueT.modules.category.model.Category;
import com.example.UniqueT.modules.category.repository.CategoryRepository;


@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductMapper productMapper;

    @Override
    public ProductResponse createProduct(CreateProductRequest request) {

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        Product product = new Product();
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setCategory(category);
        product.setStatus(ProductStatus.DRAFT);

        Product saved = productRepository.save(product);

        return ProductResponse.builder()
                .id(saved.getId())
                .name(saved.getName())
                .description(saved.getDescription())
                .status(saved.getStatus().name())
                .build();
    }

    @Override
    public ProductResponse updateProduct(Long productId, UpdateProductRequest request) {

        Product product = productRepository.findByIdAndIsDeletedFalse(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        
        // Ensure isDeleted is never null
        if (product.getIsDeleted() == null) {
            product.setIsDeleted(false);
        }

        productRepository.save(product);

        return productMapper.toResponse(product);
    }

}

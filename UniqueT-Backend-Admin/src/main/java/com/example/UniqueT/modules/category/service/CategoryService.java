package com.example.UniqueT.modules.category.service;

import com.example.UniqueT.modules.category.dto.request.CreateCategoryRequest;
import com.example.UniqueT.modules.category.dto.response.CategoryResponse;

import java.util.List;

public interface CategoryService {
    CategoryResponse createCategory(CreateCategoryRequest request);
    List<CategoryResponse> getAllCategories();
    CategoryResponse getCategoryById(Long id);
}

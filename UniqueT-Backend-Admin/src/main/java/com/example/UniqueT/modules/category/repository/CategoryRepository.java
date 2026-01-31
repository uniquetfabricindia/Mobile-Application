package com.example.UniqueT.modules.category.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.UniqueT.modules.category.model.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
}

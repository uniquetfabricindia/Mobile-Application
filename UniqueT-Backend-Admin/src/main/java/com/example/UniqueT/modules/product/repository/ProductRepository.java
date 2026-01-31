package com.example.UniqueT.modules.product.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.UniqueT.modules.product.model.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
}

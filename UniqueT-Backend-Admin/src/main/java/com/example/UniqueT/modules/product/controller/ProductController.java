package com.example.UniqueT.modules.product.controller;

import com.example.UniqueT.common.ApiResponse;
import com.example.UniqueT.modules.product.dto.request.CreateProductRequest;
import com.example.UniqueT.modules.product.dto.response.ProductResponse;
import com.example.UniqueT.modules.product.service.ProductService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/products")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class ProductController {

    private final ProductService productService;

    // 1️⃣ Create product
    @PostMapping
    public ResponseEntity<ApiResponse<ProductResponse>> create(
            @Valid @RequestBody CreateProductRequest request) {

        return ResponseEntity.ok(
                ApiResponse.success(productService.createProduct(request))
        );
    }

    // 2️⃣ Update product
    // @PutMapping("/{id}")
    // public ResponseEntity<ApiResponse<ProductResponse>> update(
    //         @PathVariable Long id,
    //         @Valid @RequestBody UpdateProductRequest request) {

    //     return ResponseEntity.ok(
    //             ApiResponse.success(productService.updateProduct(id, request))
    //     );
    // }

    // 3️⃣ Get product by ID
    // @GetMapping("/{id}")
    // public ResponseEntity<ApiResponse<ProductResponse>> getById(
    //         @PathVariable Long id) {

    //     return ResponseEntity.ok(
    //             ApiResponse.success(productService.getProductById(id))
    //     );
    // }

    // 4️⃣ List products
    // @GetMapping
    // public ResponseEntity<ApiResponse<PageResponse<ProductResponse>>> list(
    //         @RequestParam(defaultValue = "0") int page,
    //         @RequestParam(defaultValue = "10") int size) {

    //     return ResponseEntity.ok(
    //             ApiResponse.success(productService.listProducts(page, size))
    //     );
    // }

    // 5️⃣ Publish product
    // @PatchMapping("/{id}/publish")
    // public ResponseEntity<ApiResponse<String>> publish(@PathVariable Long id) {

    //     productService.publishProduct(id);
    //     return ResponseEntity.ok(ApiResponse.success("Product published"));
    // }

    // 6️⃣ Unpublish product
    // @PatchMapping("/{id}/unpublish")
    // public ResponseEntity<ApiResponse<String>> unpublish(@PathVariable Long id) {

    //     productService.unpublishProduct(id);
    //     return ResponseEntity.ok(ApiResponse.success("Product unpublished"));
    // }

    // 7️⃣ Delete product
    // @DeleteMapping("/{id}")
    // public ResponseEntity<ApiResponse<String>> delete(@PathVariable Long id) {

    //     productService.deleteProduct(id);
    //     return ResponseEntity.ok(ApiResponse.success("Product deleted"));
    // }
}


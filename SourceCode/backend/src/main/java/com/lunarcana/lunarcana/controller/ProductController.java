package com.lunarcana.lunarcana.controller;

import com.lunarcana.lunarcana.dto.ProductDTO;
import com.lunarcana.lunarcana.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // GET /api/products -> tüm ürünler
    @GetMapping
    public List<ProductDTO> getAllProducts() {
        return productService.getAllProducts();
    }

    // GET /api/products/5 -> tek ürün
    @GetMapping("/{id}")
    public ProductDTO getProduct(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    // POST /api/products -> yeni ürün (admin)
    @PostMapping
    public ResponseEntity<ProductDTO> createProduct(@Valid @RequestBody ProductDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productService.createProduct(dto));
    }

    // PUT /api/products/5/stock?value=40 -> stok güncelle (admin)
    @PutMapping("/{id}/stock")
    public ProductDTO updateStock(@PathVariable Long id, @RequestParam("value") Integer value) {
        return productService.updateStock(id, value);
    }
}
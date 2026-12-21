package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.dto.ProductDTO;
import com.lunarcana.lunarcana.entity.Product;
import com.lunarcana.lunarcana.exception.ResourceNotFoundException;
import com.lunarcana.lunarcana.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<ProductDTO> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public ProductDTO getProductById(Long id) {
        return toDTO(findProduct(id));
    }

    public ProductDTO createProduct(ProductDTO dto) {
        Product product = new Product();
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setStock(dto.getStock());
        product.setImageUrl(dto.getImageUrl());
        product.setCoinAmount(dto.getCoinAmount() == null ? 0 : dto.getCoinAmount());
        return toDTO(productRepository.save(product));
    }

    public ProductDTO updateStock(Long id, Integer newStock) {
        if (newStock == null || newStock < 0) {
            throw new IllegalArgumentException("Stock cannot be negative");
        }
        Product product = findProduct(id);
        product.setStock(newStock);
        return toDTO(productRepository.save(product));
    }

    // Ortak yardımcı: ürün yoksa 404 fırlatır
    public Product findProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }

    private ProductDTO toDTO(Product product) {
        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setDescription(product.getDescription());
        dto.setPrice(product.getPrice());
        dto.setStock(product.getStock());
        dto.setImageUrl(product.getImageUrl());
        dto.setCoinAmount(product.getCoinAmount());
        return dto;
    }
}

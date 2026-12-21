
package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.entity.ProductReview;
import com.lunarcana.lunarcana.repository.ProductReviewRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductReviewService {

    private final ProductReviewRepository productReviewRepository;

    public ProductReviewService(ProductReviewRepository productReviewRepository) {
        this.productReviewRepository = productReviewRepository;
    }

    public List<ProductReview> getReviewsByProductId(Long productId) {
        return productReviewRepository.findByProductIdOrderByCreatedAtDesc(productId);
    }

    public Optional<ProductReview> getReviewById(Long id) {
        return productReviewRepository.findById(id);
    }

    public Optional<ProductReview> getReviewByUserAndProduct(Long userId, Long productId) {
        return productReviewRepository.findByUserIdAndProductId(userId, productId);
    }

    public ProductReview saveReview(ProductReview review) {
        return productReviewRepository.save(review);
    }

    public void deleteReview(Long id) {
        productReviewRepository.deleteById(id);
    }
}

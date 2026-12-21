
package com.lunarcana.lunarcana.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public class ProductQuestionDTO {

    private Long id;

    @NotNull(message = "User ID cannot be empty")
    private Long userId;

    @NotNull(message = "Product ID cannot be empty")
    private Long productId;

    @NotBlank(message = "Question cannot be empty")
    @Size(max = 2000, message = "Question cannot exceed 2000 characters")
    private String question;

    @Size(max = 2000, message = "Answer cannot exceed 2000 characters")
    private String answer;

    private Long adminId;

    private LocalDateTime createdAt;

    private LocalDateTime answeredAt;

    private String username;

    private String productName;

    public ProductQuestionDTO() {
    }

    public ProductQuestionDTO(Long id, Long userId, Long productId,
                              String question, String answer, Long adminId,
                              LocalDateTime createdAt, LocalDateTime answeredAt) {
        this.id = id;
        this.userId = userId;
        this.productId = productId;
        this.question = question;
        this.answer = answer;
        this.adminId = adminId;
        this.createdAt = createdAt;
        this.answeredAt = answeredAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }

    public Long getAdminId() {
        return adminId;
    }

    public void setAdminId(Long adminId) {
        this.adminId = adminId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getAnsweredAt() {
        return answeredAt;
    }

    public void setAnsweredAt(LocalDateTime answeredAt) {
        this.answeredAt = answeredAt;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }
}

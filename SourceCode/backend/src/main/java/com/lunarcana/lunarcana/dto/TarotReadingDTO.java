
package com.lunarcana.lunarcana.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public class TarotReadingDTO {

    private Long id;

    @NotNull(message = "User ID cannot be empty")
    private Long userId;

    @Size(max = 1000, message = "Question cannot exceed 1000 characters")
    private String question;

    @NotNull(message = "Spread type cannot be empty")
    private String spreadType;

    private String aiInterpretation;

    private LocalDateTime createdAt;

    public TarotReadingDTO() {
    }

    public TarotReadingDTO(Long id, Long userId, String question,
                           String spreadType, String aiInterpretation,
                           LocalDateTime createdAt) {
        this.id = id;
        this.userId = userId;
        this.question = question;
        this.spreadType = spreadType;
        this.aiInterpretation = aiInterpretation;
        this.createdAt = createdAt;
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

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getSpreadType() {
        return spreadType;
    }

    public void setSpreadType(String spreadType) {
        this.spreadType = spreadType;
    }

    public String getAiInterpretation() {
        return aiInterpretation;
    }

    public void setAiInterpretation(String aiInterpretation) {
        this.aiInterpretation = aiInterpretation;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}

package com.lunarcana.lunarcana.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

import java.util.List;

/**
 * Tamamlanan fal okumasını kaydetme isteği.
 * Ücreti frontend göndermez; backend açılım türüne (spreadId) göre kendisi belirler.
 */
public class ReadingRequestDTO {

    @NotBlank(message = "Spread type cannot be empty")
    private String spreadId;

    @Size(max = 2000, message = "Question is too long")
    private String question;

    private String topic;

    @NotEmpty(message = "At least one card must be drawn")
    private List<String> cards;

    @Size(max = 20000, message = "Interpretation is too long")
    private String interpretation;

    public String getSpreadId() {
        return spreadId;
    }

    public void setSpreadId(String spreadId) {
        this.spreadId = spreadId;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }

    public List<String> getCards() {
        return cards;
    }

    public void setCards(List<String> cards) {
        this.cards = cards;
    }

    public String getInterpretation() {
        return interpretation;
    }

    public void setInterpretation(String interpretation) {
        this.interpretation = interpretation;
    }
}

package com.lunarcana.lunarcana.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class QuestionRequestDTO {

    @NotBlank(message = "Message cannot be empty")
    @Size(min = 3, max = 2000, message = "Message must be between 3 and 2000 characters")
    private String text;

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
}

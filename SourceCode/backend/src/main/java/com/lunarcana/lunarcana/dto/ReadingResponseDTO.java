package com.lunarcana.lunarcana.dto;

import java.time.LocalDateTime;
import java.util.List;

public record ReadingResponseDTO(
        Long id,
        String spreadName,
        String question,
        String topic,
        List<String> cards,
        Integer coinsSpent,
        String interpretation,
        LocalDateTime createdAt) {
}

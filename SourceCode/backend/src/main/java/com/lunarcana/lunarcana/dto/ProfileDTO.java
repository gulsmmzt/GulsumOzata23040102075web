package com.lunarcana.lunarcana.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

/** Hesap sayfasında gösterilen profil bilgileri (şifre asla dönmez) */
public record ProfileDTO(
        Long id,
        String username,
        String email,
        String role,
        LocalDate birthDate,
        String birthTime,
        String gender,
        String relationshipStatus,
        String zodiac,
        LocalDateTime createdAt,
        LocalDateTime kvkkAcceptedAt) {
}

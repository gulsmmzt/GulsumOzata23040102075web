package com.lunarcana.lunarcana.controller;

import com.lunarcana.lunarcana.dto.ReadingRequestDTO;
import com.lunarcana.lunarcana.dto.ReadingResponseDTO;
import com.lunarcana.lunarcana.security.AuthUser;
import com.lunarcana.lunarcana.service.TarotReadingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/readings")
public class TarotReadingController {

    private final TarotReadingService readingService;

    public TarotReadingController(TarotReadingService readingService) {
        this.readingService = readingService;
    }

    // POST /api/readings -> okumayı kaydet, ücreti cüzdandan düş
    @PostMapping
    public ResponseEntity<ReadingResponseDTO> save(@AuthenticationPrincipal AuthUser user,
                                                   @Valid @RequestBody ReadingRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(readingService.saveReading(user.id(), request));
    }

    // GET /api/readings/my -> kullanıcının geçmiş okumaları
    @GetMapping("/my")
    public List<ReadingResponseDTO> myReadings(@AuthenticationPrincipal AuthUser user) {
        return readingService.getReadingsForUser(user.id());
    }
}

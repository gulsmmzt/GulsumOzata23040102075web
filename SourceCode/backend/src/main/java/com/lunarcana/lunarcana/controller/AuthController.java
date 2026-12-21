package com.lunarcana.lunarcana.controller;

import com.lunarcana.lunarcana.dto.AuthResponseDTO;
import com.lunarcana.lunarcana.dto.LoginDTO;
import com.lunarcana.lunarcana.dto.UserDTO;
import com.lunarcana.lunarcana.security.AuthUser;
import com.lunarcana.lunarcana.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // POST /api/auth/register -> yeni üye (rolü her zaman USER)
    @PostMapping("/register")
    public ResponseEntity<AuthResponseDTO> register(@Valid @RequestBody UserDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(dto));
    }

    // POST /api/auth/login -> e-posta + şifre doğruysa token döner
    @PostMapping("/login")
    public AuthResponseDTO login(@Valid @RequestBody LoginDTO dto) {
        return authService.login(dto);
    }

    // GET /api/auth/me -> token sahibi kullanıcının bilgileri (giriş gerekli)
    @GetMapping("/me")
    public AuthResponseDTO me(@AuthenticationPrincipal AuthUser user) {
        return authService.getCurrentUser(user.id());
    }
}

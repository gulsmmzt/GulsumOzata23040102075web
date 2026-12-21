package com.lunarcana.lunarcana.controller;

import com.lunarcana.lunarcana.dto.PasswordChangeDTO;
import com.lunarcana.lunarcana.dto.ProfileDTO;
import com.lunarcana.lunarcana.dto.ProfileUpdateDTO;
import com.lunarcana.lunarcana.security.AuthUser;
import com.lunarcana.lunarcana.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/account")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    // GET /api/account/profile
    @GetMapping("/profile")
    public ProfileDTO profile(@AuthenticationPrincipal AuthUser user) {
        return accountService.getProfile(user.id());
    }

    // PUT /api/account/profile
    @PutMapping("/profile")
    public ProfileDTO updateProfile(@AuthenticationPrincipal AuthUser user,
                                    @Valid @RequestBody ProfileUpdateDTO dto) {
        return accountService.updateProfile(user.id(), dto);
    }

    // PUT /api/account/password
    @PutMapping("/password")
    public ResponseEntity<Void> changePassword(@AuthenticationPrincipal AuthUser user,
                                               @Valid @RequestBody PasswordChangeDTO dto) {
        accountService.changePassword(user.id(), dto);
        return ResponseEntity.noContent().build();
    }

    // POST /api/account/delete  { "password": "..." } -> KVKK silme hakkı
    @PostMapping("/delete")
    public ResponseEntity<Void> deleteAccount(@AuthenticationPrincipal AuthUser user,
                                              @RequestBody Map<String, String> body) {
        accountService.deleteAccount(user.id(), body.get("password"));
        return ResponseEntity.noContent().build();
    }
}

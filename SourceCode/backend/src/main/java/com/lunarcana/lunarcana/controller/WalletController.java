package com.lunarcana.lunarcana.controller;

import com.lunarcana.lunarcana.dto.WalletDTO;
import com.lunarcana.lunarcana.security.AuthUser;
import com.lunarcana.lunarcana.service.WalletService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wallet")
public class WalletController {

    private final WalletService walletService;

    public WalletController(WalletService walletService) {
        this.walletService = walletService;
    }

    // GET /api/wallet -> bakiye + coin hareketleri (giriş gerekli)
    @GetMapping
    public WalletDTO myWallet(@AuthenticationPrincipal AuthUser user) {
        return walletService.getWallet(user.id());
    }
}

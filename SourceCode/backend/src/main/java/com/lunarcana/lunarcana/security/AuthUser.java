package com.lunarcana.lunarcana.security;

/**
 * Token doğrulandıktan sonra "şu an giriş yapmış kullanıcı" bilgisini taşır.
 * Controller'larda @AuthenticationPrincipal AuthUser user şeklinde alınır.
 */
public record AuthUser(Long id, String email, String role) {

    public boolean isAdmin() {
        return "ADMIN".equals(role);
    }
}

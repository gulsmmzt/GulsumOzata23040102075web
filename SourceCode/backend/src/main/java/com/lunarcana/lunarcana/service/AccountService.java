package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.dto.PasswordChangeDTO;
import com.lunarcana.lunarcana.dto.ProfileDTO;
import com.lunarcana.lunarcana.dto.ProfileUpdateDTO;
import com.lunarcana.lunarcana.entity.User;
import com.lunarcana.lunarcana.exception.BadRequestException;
import com.lunarcana.lunarcana.exception.ResourceNotFoundException;
import com.lunarcana.lunarcana.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class AccountService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TarotReadingService readingService;

    public AccountService(UserRepository userRepository,
                          PasswordEncoder passwordEncoder,
                          TarotReadingService readingService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.readingService = readingService;
    }

    @Transactional(readOnly = true)
    public ProfileDTO getProfile(Long userId) {
        return toDTO(findUser(userId));
    }

    @Transactional
    public ProfileDTO updateProfile(Long userId, ProfileUpdateDTO dto) {
        User user = findUser(userId);
        String newEmail = dto.getEmail().trim().toLowerCase();

        if (!newEmail.equals(user.getEmail()) && userRepository.existsByEmail(newEmail)) {
            throw new BadRequestException("This email is already used by another account.");
        }

        user.setUsername(dto.getUsername().trim());
        user.setEmail(newEmail);
        user.setBirthDate(dto.getBirthDate());
        user.setBirthTime(blankToNull(dto.getBirthTime()));
        user.setGender(blankToNull(dto.getGender()));
        user.setRelationshipStatus(blankToNull(dto.getRelationshipStatus()));
        user.setZodiac(blankToNull(dto.getZodiac()));

        return toDTO(userRepository.save(user));
    }

    @Transactional
    public void changePassword(Long userId, PasswordChangeDTO dto) {
        User user = findUser(userId);
        // 401 değil 400 dönüyoruz: yanlış şifre girmek oturumu kapatmamalı
        if (!passwordEncoder.matches(dto.getCurrentPassword(), user.getPassword())) {
            throw new BadRequestException("Current password is incorrect.");
        }
        user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
        userRepository.save(user);
    }

    /**
     * KVKK md. 7 – Kişisel verilerin silinmesi / anonim hale getirilmesi.
     * Fal kayıtları (doğum bilgileri, sorular) tamamen silinir.
     * Sipariş ve coin hareketleri yasal saklama yükümlülüğü nedeniyle tutulur,
     * ancak kişiyle bağı koparılır (ad, e-posta ve profil bilgileri anonimleştirilir).
     */
    @Transactional
    public void deleteAccount(Long userId, String password) {
        User user = findUser(userId);

        if ("ADMIN".equals(user.getRole())) {
            throw new BadRequestException("Admin accounts cannot be deleted from this page.");
        }
        if (password == null || !passwordEncoder.matches(password, user.getPassword())) {
            throw new BadRequestException("Password is incorrect.");
        }

        readingService.deleteReadingsForUser(userId);

        // Hesap artık kullanılamaz: e-posta değişti, şifre kimsenin bilmediği rastgele bir değer.
        // (Rol USER kalır; veritabanındaki rol kısıtlarıyla çakışmaması için)
        user.setUsername("Deleted User #" + user.getId());
        user.setEmail("deleted-" + user.getId() + "@lunarcana.invalid");
        user.setPassword(passwordEncoder.encode(UUID.randomUUID().toString()));
        user.setBirthDate(null);
        user.setBirthTime(null);
        user.setGender(null);
        user.setRelationshipStatus(null);
        user.setZodiac(null);
        userRepository.save(user);
    }

    private User findUser(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private ProfileDTO toDTO(User u) {
        return new ProfileDTO(
                u.getId(),
                u.getUsername(),
                u.getEmail(),
                u.getRole(),
                u.getBirthDate(),
                u.getBirthTime(),
                u.getGender(),
                u.getRelationshipStatus(),
                u.getZodiac(),
                u.getCreatedAt(),
                u.getKvkkAcceptedAt());
    }
}

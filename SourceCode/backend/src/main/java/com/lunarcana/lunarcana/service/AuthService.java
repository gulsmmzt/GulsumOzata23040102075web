package com.lunarcana.lunarcana.service;

import com.lunarcana.lunarcana.dto.AuthResponseDTO;
import com.lunarcana.lunarcana.dto.LoginDTO;
import com.lunarcana.lunarcana.dto.UserDTO;
import com.lunarcana.lunarcana.entity.User;
import com.lunarcana.lunarcana.exception.BadRequestException;
import com.lunarcana.lunarcana.exception.ResourceNotFoundException;
import com.lunarcana.lunarcana.exception.UnauthorizedException;
import com.lunarcana.lunarcana.repository.UserRepository;
import com.lunarcana.lunarcana.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponseDTO register(UserDTO dto) {
        String email = dto.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new BadRequestException("This email is already registered.");
        }

        User user = new User();
        user.setUsername(dto.getUsername().trim());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(dto.getPassword())); // hash'lenmiş şifre
        user.setRole("USER"); // kayıt olan herkes normal kullanıcıdır, admin olamaz
        user.setKvkkAcceptedAt(java.time.LocalDateTime.now()); // onay zamanı kayıt altına alınır

        return buildResponse(userRepository.save(user));
    }

    public AuthResponseDTO login(LoginDTO dto) {
        String email = dto.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password."));

        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new UnauthorizedException("Invalid email or password.");
        }

        return buildResponse(user);
    }

    public AuthResponseDTO getCurrentUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return new AuthResponseDTO(null, user.getId(), user.getUsername(), user.getEmail(), user.getRole());
    }

    private AuthResponseDTO buildResponse(User user) {
        return new AuthResponseDTO(
                jwtService.generateToken(user),
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole());
    }
}

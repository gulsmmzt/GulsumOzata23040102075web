package com.lunarcana.lunarcana.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String username;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false, length = 20)
    private String role = "USER";

    // ---- Profil bilgileri (isteğe bağlı) ----
    @Column(name = "birth_date")
    private LocalDate birthDate;

    @Column(name = "birth_time", length = 10)
    private String birthTime;

    @Column(length = 30)
    private String gender;

    @Column(name = "relationship_status", length = 40)
    private String relationshipStatus;

    @Column(length = 20)
    private String zodiac;

    // KVKK aydınlatma metninin onaylandığı an (ispat için saklanır)
    @Column(name = "kvkk_accepted_at")
    private LocalDateTime kvkkAcceptedAt;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    public User() {
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public String getBirthTime() {
        return birthTime;
    }

    public void setBirthTime(String birthTime) {
        this.birthTime = birthTime;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getRelationshipStatus() {
        return relationshipStatus;
    }

    public void setRelationshipStatus(String relationshipStatus) {
        this.relationshipStatus = relationshipStatus;
    }

    public String getZodiac() {
        return zodiac;
    }

    public void setZodiac(String zodiac) {
        this.zodiac = zodiac;
    }

    public LocalDateTime getKvkkAcceptedAt() {
        return kvkkAcceptedAt;
    }

    public void setKvkkAcceptedAt(LocalDateTime kvkkAcceptedAt) {
        this.kvkkAcceptedAt = kvkkAcceptedAt;
    }
}

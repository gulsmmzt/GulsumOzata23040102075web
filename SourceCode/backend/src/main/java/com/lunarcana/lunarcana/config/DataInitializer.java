package com.lunarcana.lunarcana.config;

import com.lunarcana.lunarcana.entity.Product;
import com.lunarcana.lunarcana.entity.User;
import com.lunarcana.lunarcana.repository.ProductRepository;
import com.lunarcana.lunarcana.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(ProductRepository productRepository,
                           UserRepository userRepository,
                           PasswordEncoder passwordEncoder) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedAdmin();
        seedProducts();
    }

    // Kayıt formundan admin olunamaz; ilk admin hesabı burada oluşturulur
    private void seedAdmin() {
        if (userRepository.existsByEmail("admin@lunarcana.com")) {
            return;
        }
        User admin = new User();
        admin.setUsername("Lunarcana Admin");
        admin.setEmail("admin@lunarcana.com");
        admin.setPassword(passwordEncoder.encode("admin1234"));
        admin.setRole("ADMIN");
        userRepository.save(admin);
    }

    private void seedProducts() {
        if (productRepository.count() > 0) {
            return; // zaten veri varsa tekrar ekleme
        }
        productRepository.save(pack("Moon Dust", "A small pouch of lunar dust.", "49", 50));
        productRepository.save(pack("Crescent", "The light of a rising crescent.", "99", 120));
        productRepository.save(pack("Starlight", "Bottled starlight for deeper readings.", "199", 300));
        productRepository.save(pack("Galaxy", "An entire galaxy of Moon Coins.", "399", 700));
    }

    private Product pack(String name, String description, String price, int coins) {
        Product p = new Product();
        p.setName(name);
        p.setDescription(description);
        p.setPrice(new BigDecimal(price));
        p.setStock(100);
        p.setCoinAmount(coins);
        return p;
    }
}

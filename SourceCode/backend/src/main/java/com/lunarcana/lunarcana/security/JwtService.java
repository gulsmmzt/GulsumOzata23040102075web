package com.lunarcana.lunarcana.security;

import com.lunarcana.lunarcana.entity.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * JWT (JSON Web Token) üretir ve doğrular.
 * Token üç parçadan oluşur:  header.payload.signature
 *  - header   : hangi algoritmayla imzalandığı (HS256)
 *  - payload  : kullanıcı bilgisi (id, email, rol) ve son kullanma zamanı
 *  - signature: header+payload'ın gizli anahtarla HMAC-SHA256 imzası
 * İmza sadece sunucudaki gizli anahtarla üretilebildiği için,
 * kullanıcı token'daki rolü "ADMIN" yapmaya çalışırsa imza tutmaz ve token reddedilir.
 */
@Service
public class JwtService {

    private static final Base64.Encoder ENCODER = Base64.getUrlEncoder().withoutPadding();
    private static final Base64.Decoder DECODER = Base64.getUrlDecoder();

    private final byte[] secret;
    private final long expirationSeconds;

    public JwtService(@Value("${lunarcana.jwt.secret}") String secret,
                      @Value("${lunarcana.jwt.expiration-hours:24}") long expirationHours) {
        this.secret = secret.getBytes(StandardCharsets.UTF_8);
        this.expirationSeconds = expirationHours * 3600;
    }

    public String generateToken(User user) {
        long exp = Instant.now().getEpochSecond() + expirationSeconds;

        String header = "{\"alg\":\"HS256\",\"typ\":\"JWT\"}";
        String payload = "{\"sub\":\"" + user.getEmail() + "\","
                + "\"uid\":" + user.getId() + ","
                + "\"role\":\"" + user.getRole() + "\","
                + "\"exp\":" + exp + "}";

        String unsigned = encode(header) + "." + encode(payload);
        return unsigned + "." + sign(unsigned);
    }

    /** Token geçerliyse içindeki kullanıcıyı, değilse null döner. */
    public AuthUser validateToken(String token) {
        try {
            String[] parts = token.split("\\.");
            if (parts.length != 3) {
                return null;
            }

            // 1) İmza kontrolü: içerik değiştirilmiş mi?
            String expected = sign(parts[0] + "." + parts[1]);
            if (!MessageDigest.isEqual(
                    expected.getBytes(StandardCharsets.UTF_8),
                    parts[2].getBytes(StandardCharsets.UTF_8))) {
                return null;
            }

            // 2) Süre kontrolü: token'ın süresi dolmuş mu?
            String payload = new String(DECODER.decode(parts[1]), StandardCharsets.UTF_8);
            long exp = Long.parseLong(find(payload, "\"exp\":(\\d+)"));
            if (Instant.now().getEpochSecond() > exp) {
                return null;
            }

            return new AuthUser(
                    Long.parseLong(find(payload, "\"uid\":(\\d+)")),
                    find(payload, "\"sub\":\"([^\"]*)\""),
                    find(payload, "\"role\":\"([^\"]*)\""));
        } catch (Exception e) {
            return null;
        }
    }

    private String encode(String text) {
        return ENCODER.encodeToString(text.getBytes(StandardCharsets.UTF_8));
    }

    private String sign(String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret, "HmacSHA256"));
            return ENCODER.encodeToString(mac.doFinal(data.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            throw new IllegalStateException("Could not sign token", e);
        }
    }

    private String find(String json, String regex) {
        Matcher m = Pattern.compile(regex).matcher(json);
        if (!m.find()) {
            throw new IllegalArgumentException("Missing field in token");
        }
        return m.group(1);
    }
}

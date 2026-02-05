package com.example.UniqueT.modules.auth.security;

import com.example.UniqueT.modules.auth.model.Admin;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Slf4j
@Service
public class JwtService {

    private static final String SECRET_KEY = "UniqueT-Admin-Secret-Key-For-JWT-Token-Generation-2026";
    private static final long EXPIRATION_TIME = 7 * 24 * 60 * 60 * 1000; // 7 days (increased for testing)
    private final SecretKey key;

    public JwtService() {
        // Create a proper SecretKey from the string
        this.key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));
        log.info("=== JwtService: SecretKey initialized ===");
    }

    public String generateToken(Admin admin) {
        String token = Jwts.builder()
                .setSubject(admin.getEmail())
                .claim("role", admin.getRole().getRoleName())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
        log.info("=== JwtService: Token generated for admin: {} ===", admin.getEmail());
        return token;
    }

    public String extractEmail(String token) {
        String email = getClaims(token).getSubject();
        log.info("=== JwtService: Email extracted from token: {} ===", email);
        return email;
    }

    public String extractRole(String token) {
        String role = getClaims(token).get("role", String.class);
        log.info("=== JwtService: Role extracted from token: {} ===", role);
        return role;
    }

    public boolean isTokenValid(String token) {
        try {
            boolean isExpired = isTokenExpired(token);
            boolean isValid = !isExpired;
            log.info("=== JwtService: Token validation - Expired: {}, Valid: {} ===", isExpired, isValid);
            return isValid;
        } catch (Exception e) {
            log.error("=== JwtService: Exception during token validation ===", e);
            return false;
        }
    }

    public Claims getClaims(String token) {
        try {
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
            log.info("=== JwtService: Claims parsed successfully ===");
            return claims;
        } catch (Exception e) {
            log.error("=== JwtService: Exception while parsing claims ===", e);
            throw e;
        }
    }

    public boolean isTokenExpired(String token) {
        Date expiration = getClaims(token).getExpiration();
        boolean isExpired = expiration.before(new Date());
        log.info("=== JwtService: Token expiration date: {}, Is expired: {} ===", expiration, isExpired);
        return isExpired;
    }
}

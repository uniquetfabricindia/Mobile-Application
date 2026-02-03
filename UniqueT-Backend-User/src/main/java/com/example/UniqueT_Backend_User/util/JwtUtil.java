package com.example.UniqueT_Backend_User.util;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
class JwtUtil {

    private static final long EXPIRATION_TIME = 1000 * 60 * 60 * 24; // 24 hrs
    private final SecretKey key = Keys.hmacShaKeyFor("UniqueT-Admin-Secret-Key-For-JWT-2026".getBytes());

    public String generateToken(Long adminId, String role) {
        return Jwts.builder()
                .subject(String.valueOf(adminId))
                .claim("role", role)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(key)
                .compact();
    }

    public Claims validateToken(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}

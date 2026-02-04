package com.example.UniqueT_Backend_User.modules.auth.security;

import com.example.UniqueT_Backend_User.modules.auth.model.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class UserJwtService {

	private static final String SECRET_KEY = "UniqueT-User-Secret-Key-For-JWT-Token-Generation-2026";
	private static final long EXPIRATION_TIME = 24 * 60 * 60 * 1000; // 1 day
	private final SecretKey key;

	public UserJwtService() {
		this.key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));
	}

	public String generateToken(User user) {
		return Jwts.builder()
				.subject(user.getPhoneNumber())
				.claim("userId", user.getId())
				.issuedAt(new Date())
				.expiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
				.signWith(key)
				.compact();
	}

	public Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        
        if (authentication == null || !authentication.isAuthenticated() 
            || "anonymousUser".equals(authentication.getPrincipal())) {
            return null; // Return null for anonymous users
        }
        
        String principal = authentication.getName();
        try {
            return Long.parseLong(principal);
        } catch (NumberFormatException e) {
            return null; // Return null if parsing fails
        }
    }
}

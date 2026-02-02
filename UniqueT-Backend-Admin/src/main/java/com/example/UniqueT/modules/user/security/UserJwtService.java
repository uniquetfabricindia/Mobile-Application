package com.example.UniqueT.modules.user.security;

import com.example.UniqueT.modules.user.model.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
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
				.setSubject(user.getPhoneNumber())
				.claim("userId", user.getId())
				.setIssuedAt(new Date())
				.setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
				.signWith(key, SignatureAlgorithm.HS256)
				.compact();
	}
}

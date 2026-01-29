package com.example.Expense_Backend.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtUtil {

    private static final String SECRET =
            "expense_tracker_secret_key_123456789_expense_tracker";

    private static final long EXPIRATION_TIME = 24 * 60 * 60 * 1000;

    // ✅ subject = userId
    public String generateToken(Long userId, String username, String mobile) {
        return Jwts.builder()
                .setSubject(String.valueOf(userId))   // ⭐ userId
                .claim("username", username)
//                .claim("mobile", mobile)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(
                        Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8)),
                        SignatureAlgorithm.HS256
                )
                .compact();
    }

    // ✅ THIS RETURNS USER ID (rename it mentally)
    public Long extractUserId(String token) {
        return Long.parseLong(getClaims(token).getSubject());
    }

    private Claims getClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(SECRET.getBytes(StandardCharsets.UTF_8))
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}


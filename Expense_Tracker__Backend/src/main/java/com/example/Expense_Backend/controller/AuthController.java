package com.example.Expense_Backend.controller;

import com.example.Expense_Backend.DTO.LoginRequest;
import com.example.Expense_Backend.entity.User;
import com.example.Expense_Backend.repository.Userrepository;
import com.example.Expense_Backend.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final Userrepository userRepository;

    public AuthController(AuthenticationManager authenticationManager,
                          JwtUtil jwtUtil,
                          Userrepository userRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        // 1️⃣ Spring Security authentication
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getMobileNo(),
                        request.getPassword()
                )
        );

        // 2️⃣ Load full user entity
        User user = userRepository.findByMobileNo(request.getMobileNo())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 3️⃣ Generate JWT
        String token = jwtUtil.generateToken(
                user.getId(),  // subject = userId
                user.getName(),
                user.getMobileNo()
        );

        // 4️⃣ Send token + user info
        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", Map.of(
//                        "id", user.getId(),
                        "username", user.getName()
//                        "mobile", user.getMobileNo()
                )
        ));
    }
}



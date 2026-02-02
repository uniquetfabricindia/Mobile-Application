package com.example.UniqueT.modules.auth.controller;

import com.example.UniqueT.common.ApiResponse;
import com.example.UniqueT.modules.auth.dto.request.AdminLoginRequest;
import com.example.UniqueT.modules.auth.dto.request.AdminRegisterRequest;
import com.example.UniqueT.modules.auth.dto.response.AdminLoginResponse;
import com.example.UniqueT.modules.auth.model.Admin;
import com.example.UniqueT.modules.auth.service.AdminAuthService;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/auth")
public class AdminAuthController {

    @Autowired
    private AdminAuthService adminAuthService;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    @Operation(summary = "Admin Login", description = "Authenticate admin user")
    @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Login successful")
    public ResponseEntity<ApiResponse<AdminLoginResponse>> login(@RequestBody AdminLoginRequest request) {
        AdminLoginResponse response = adminAuthService.login(request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PostMapping("/register")
    @Operation(summary = "Register New Admin", description = "Create a new admin user (should be secured in production)")
    @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Admin registered successfully")
    public ResponseEntity<ApiResponse<Admin>> register(@RequestBody AdminRegisterRequest request) {
        Admin admin = adminAuthService.registerAdmin(request);
        return ResponseEntity.ok(ApiResponse.success(admin));
    }
    
    // Temporary debug endpoint - REMOVE IN PRODUCTION
    @GetMapping("/hash-password")
    public ResponseEntity<String> hashPassword(@RequestParam String password) {
        String hashed = passwordEncoder.encode(password);
        return ResponseEntity.ok("Hashed password: " + hashed);
    }
    
    // Temporary debug endpoint - REMOVE IN PRODUCTION
    @PostMapping("/verify-password")
    public ResponseEntity<String> verifyPassword(
            @RequestParam String plainPassword,
            @RequestParam String hashedPassword) {
        boolean matches = passwordEncoder.matches(plainPassword, hashedPassword);
        return ResponseEntity.ok("Password matches: " + matches);
    }
}

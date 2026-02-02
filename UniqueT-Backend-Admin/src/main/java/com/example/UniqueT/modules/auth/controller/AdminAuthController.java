package com.example.UniqueT.modules.auth.controller;

import com.example.UniqueT.common.ApiResponse;
import com.example.UniqueT.modules.auth.dto.request.AdminLoginRequest;
import com.example.UniqueT.modules.auth.dto.request.AdminPasswordUpdateRequest;
import com.example.UniqueT.modules.auth.dto.request.AdminRegisterRequest;
import com.example.UniqueT.modules.auth.dto.response.AdminLoginResponse;
import com.example.UniqueT.modules.auth.dto.response.GenericResponse;
import com.example.UniqueT.modules.auth.service.AdminAuthService;
import com.example.UniqueT.modules.auth.security.JwtService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/auth")
public class AdminAuthController {

    @Autowired
    private AdminAuthService adminAuthService;
    
    @Autowired
    private JwtService jwtService;

    // login 
    @PostMapping("/login")
    @Operation(summary = "Admin Login", description = "Authenticate admin user")
    public ResponseEntity<ApiResponse<AdminLoginResponse>> login(@RequestBody AdminLoginRequest request) {
        AdminLoginResponse response = adminAuthService.login(request);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    // register 
    @PostMapping("/register")
    @Operation(summary = "Register New Admin", description = "Register a new admin user (SUPER_ADMIN only)")
    public ResponseEntity<ApiResponse<?>> register(@RequestBody AdminRegisterRequest request) {
        var admin = adminAuthService.registerAdmin(request);
        return ResponseEntity.ok(ApiResponse.success(admin));
    }

    // update-password - Uses JWT token to identify admin
    @PutMapping("/password")
    @Operation(summary = "Update Admin Password", description = "Update password using JWT token")
    @SecurityRequirement(name = "bearerAuth")
    public ResponseEntity<ApiResponse<GenericResponse>> updatePassword(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestBody AdminPasswordUpdateRequest request) {
        
        // Validate Authorization header
        if (authHeader == null || authHeader.isEmpty()) {
            throw new RuntimeException("Authorization header is missing");
        }
        
        if (!authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Invalid Authorization header format. Expected: Bearer <token>");
        }
        
        // Extract token from "Bearer <token>"
        String token = authHeader.substring(7); // Remove "Bearer " prefix
        
        if (token.isEmpty()) {
            throw new RuntimeException("Token is empty");
        }
        
        String email = jwtService.extractEmail(token);
        adminAuthService.updatePassword(email, request);
        
        return ResponseEntity.ok(ApiResponse.success(new GenericResponse("Password updated successfully")));
    }
}

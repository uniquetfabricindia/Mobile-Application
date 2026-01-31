package com.example.UniqueT.modules.auth.controller;

import com.example.UniqueT.modules.auth.dto.request.AdminLoginRequest;
import com.example.UniqueT.modules.auth.dto.response.AdminLoginResponse;
import com.example.UniqueT.modules.auth.service.AdminAuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/auth")
@RequiredArgsConstructor
public class AdminAuthController {

    private final AdminAuthService adminAuthService;

    @PostMapping("/login")
    @Operation(summary = "Admin Login", description = "Authenticate admin user")
    @ApiResponse(responseCode = "200", description = "Login successful")
    public ResponseEntity<?> login(@RequestBody AdminLoginRequest request) {
        AdminLoginResponse response = adminAuthService.login(request);
        return ResponseEntity.ok(response);
    }
}

package com.example.UniqueT.modules.auth.service;

import com.example.UniqueT.modules.auth.dto.request.AdminLoginRequest;
import com.example.UniqueT.modules.auth.dto.response.AdminLoginResponse;
import com.example.UniqueT.modules.auth.model.Admin;
import com.example.UniqueT.modules.auth.repository.AdminRepository;
import com.example.UniqueT.modules.auth.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminAuthServiceImpl implements AdminAuthService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @Override
    public AdminLoginResponse login(AdminLoginRequest request) {

        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(admin);

        return AdminLoginResponse.builder()
                .token(token)
                .adminId(admin.getId())
                .name(admin.getName())
                .role(admin.getRole().getRoleName())
                .build();
    }
}

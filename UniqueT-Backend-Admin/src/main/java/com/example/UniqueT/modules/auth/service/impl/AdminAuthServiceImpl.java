package com.example.UniqueT.modules.auth.service;

import com.example.UniqueT.modules.auth.dto.request.AdminLoginRequest;
import com.example.UniqueT.modules.auth.dto.request.AdminRegisterRequest;
import com.example.UniqueT.modules.auth.dto.response.AdminLoginResponse;
import com.example.UniqueT.modules.auth.model.Admin;
import com.example.UniqueT.modules.auth.model.Role;
import com.example.UniqueT.modules.auth.repository.AdminRepository;
import com.example.UniqueT.modules.auth.repository.RoleRepository;
import com.example.UniqueT.modules.auth.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminAuthServiceImpl implements AdminAuthService {

    private final AdminRepository adminRepository;
    private final RoleRepository roleRepository;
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

    @Override
    public Admin registerAdmin(AdminRegisterRequest request) {
        // Check if admin already exists
        if (adminRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Admin with this email already exists");
        }

        // Get role
        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new RuntimeException("Role not found"));

        // Create new admin
        Admin admin = new Admin();
        admin.setName(request.getName());
        admin.setEmail(request.getEmail());
        admin.setPassword(passwordEncoder.encode(request.getPassword())); // Hash password here!
        admin.setRole(role);

        return adminRepository.save(admin);
    }
}

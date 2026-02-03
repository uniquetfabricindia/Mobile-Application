package com.example.UniqueT.modules.auth.service;

import com.example.UniqueT.modules.auth.dto.request.AdminLoginRequest;
import com.example.UniqueT.modules.auth.dto.request.AdminPasswordUpdateRequest;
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

    // login_service
    @Override
    public AdminLoginResponse login(AdminLoginRequest request) {

        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(admin);

        return new AdminLoginResponse(
            token,
            admin.getId(),
            admin.getName(),
            admin.getRole().getRoleName()
        );
    }

    // register_service
    @Override
    public Admin registerAdmin(AdminRegisterRequest request) {
        // Check if admin already exists
        if (adminRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Admin with this email already exists");
        }

        // Get role (by id or name)
        Role role;
        if (request.getRoleId() != null) {
            role = roleRepository.findById(request.getRoleId())
                    .orElseThrow(() -> new RuntimeException("Role not found"));
        } else if (request.getRole() != null && !request.getRole().isBlank()) {
            role = roleRepository.findByRoleName(request.getRole())
                    .orElseThrow(() -> new RuntimeException("Role not found"));
        } else {
            throw new RuntimeException("Role id or role name is required");
        }

        // Create new admin
        Admin admin = new Admin();
        admin.setName(request.getName());
        admin.setEmail(request.getEmail());
        admin.setPassword(passwordEncoder.encode(request.getPassword())); // Hash password here!
        admin.setRole(role);

        return adminRepository.save(admin);
    }

    // update_admin_password - Uses email extracted from JWT token
    @Override
    public void updatePassword(String email, AdminPasswordUpdateRequest request) {

        Admin admin = adminRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Admin not found"));

        if (!passwordEncoder.matches(request.getCurrentPassword(), admin.getPassword())) {
            throw new RuntimeException("Current password is incorrect");
        }

        admin.setPassword(passwordEncoder.encode(request.getNewPassword()));
        adminRepository.save(admin);
    }

}

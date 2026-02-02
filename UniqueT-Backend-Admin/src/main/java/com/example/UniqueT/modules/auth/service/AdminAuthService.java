package com.example.UniqueT.modules.auth.service;

import com.example.UniqueT.modules.auth.dto.request.AdminLoginRequest;
import com.example.UniqueT.modules.auth.dto.request.AdminPasswordUpdateRequest;
import com.example.UniqueT.modules.auth.dto.request.AdminRegisterRequest;
import com.example.UniqueT.modules.auth.dto.response.AdminLoginResponse;
import com.example.UniqueT.modules.auth.model.Admin;

public interface AdminAuthService {
    AdminLoginResponse login(AdminLoginRequest request);
    Admin registerAdmin(AdminRegisterRequest request);
    void updatePassword(String email, AdminPasswordUpdateRequest request);
}


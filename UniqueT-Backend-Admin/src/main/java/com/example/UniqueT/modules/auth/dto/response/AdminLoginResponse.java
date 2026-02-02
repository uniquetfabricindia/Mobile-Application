package com.example.UniqueT.modules.auth.dto.response;

public class AdminLoginResponse {
    private String token;
    private Long adminId;
    private String name;
    private String role;

    public AdminLoginResponse() {
    }

    public AdminLoginResponse(String token, Long adminId, String name, String role) {
        this.token = token;
        this.adminId = adminId;
        this.name = name;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Long getAdminId() {
        return adminId;
    }

    public void setAdminId(Long adminId) {
        this.adminId = adminId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}

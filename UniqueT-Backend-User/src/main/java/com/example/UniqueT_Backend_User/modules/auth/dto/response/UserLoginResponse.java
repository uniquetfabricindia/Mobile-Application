package com.example.UniqueT_Backend_User.modules.auth.dto.response;

public class UserLoginResponse {
    private String token;
    private Long userId;

    public UserLoginResponse() {
    }

    public UserLoginResponse(String token, Long userId) {
        this.token = token;
        this.userId = userId;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}

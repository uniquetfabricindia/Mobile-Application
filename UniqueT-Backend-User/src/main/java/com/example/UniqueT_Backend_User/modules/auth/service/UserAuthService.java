package com.example.UniqueT_Backend_User.modules.auth.service;

import com.example.UniqueT_Backend_User.modules.auth.dto.response.UserLoginResponse;


public interface UserAuthService {

    void requestOtp(String phoneNumber);

    UserLoginResponse verifyOtp(String phoneNumber, String otp);
}

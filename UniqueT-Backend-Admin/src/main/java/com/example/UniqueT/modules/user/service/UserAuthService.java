package com.example.UniqueT.modules.user.service;

import com.example.UniqueT.modules.user.dto.response.UserLoginResponse;


public interface UserAuthService {

    void requestOtp(String phoneNumber);

    UserLoginResponse verifyOtp(String phoneNumber, String otp);
}

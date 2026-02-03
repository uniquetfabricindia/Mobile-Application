package com.example.UniqueT_Backend_User.modules.auth.controller;

import com.example.UniqueT_Backend_User.modules.auth.dto.request.UserOtpRequest;
import com.example.UniqueT_Backend_User.modules.auth.dto.request.UserOtpVerifyRequest;
import com.example.UniqueT_Backend_User.modules.auth.dto.response.UserLoginResponse;
import com.example.UniqueT_Backend_User.modules.auth.service.UserAuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/user/auth")
public class UserAuthController {

    private final UserAuthService userAuthService;

    public UserAuthController(UserAuthService userAuthService) {
        this.userAuthService = userAuthService;
    }

    @PostMapping("/request-otp")
    public ResponseEntity<?> requestOtp(
            @RequestBody UserOtpRequest request) {

        userAuthService.requestOtp(request.getPhoneNumber());
        return ResponseEntity.ok("OTP sent successfully");
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<UserLoginResponse> verifyOtp(
            @RequestBody UserOtpVerifyRequest request) {

        return ResponseEntity.ok(
                userAuthService.verifyOtp(
                        request.getPhoneNumber(),
                        request.getOtp()
                )
        );
    }
}

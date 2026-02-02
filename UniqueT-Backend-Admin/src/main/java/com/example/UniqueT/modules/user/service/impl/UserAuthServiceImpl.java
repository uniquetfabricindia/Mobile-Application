package com.example.UniqueT.modules.user.service.impl;

import com.example.UniqueT.modules.user.dto.response.UserLoginResponse;
import com.example.UniqueT.modules.user.model.User;
import com.example.UniqueT.modules.user.repository.UserRepository;
import com.example.UniqueT.modules.user.security.UserJwtService;
import com.example.UniqueT.modules.user.service.UserAuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class UserAuthServiceImpl implements UserAuthService {

    private final UserRepository userRepository;
    private final UserJwtService userJwtService;
    
    // Store OTP in memory (key: phoneNumber, value: otp)
    private final Map<String, String> otpStorage = new HashMap<>();

    @Override
    public void requestOtp(String phoneNumber) {
        // Generate random 6-digit OTP
        String otp = String.format("%06d", new Random().nextInt(1000000));
        
        // Store OTP for this phone number
        String otp = String.format("%06d", new Random().nextInt(1000000));
        
        System.out.println("OTP for " + phoneNumber + " is " + otp);
        // TODO: Send OTP via SMS
    }

    @Override
    public UserLoginResponse verifyOtp(String phoneNumber, String otp) {
        // Retrieve stored OTP
        String storedOtp = otpStorage.get(phoneNumber);
        
        // Validate OTP
        if (storedOtp == null || !storedOtp.equals(otp)) {
            throw new RuntimeException("Invalid or expired OTP");
        }
        
        // Remove OTP after successful verification
        otpStorage.remove(phoneNumber);

        // Create / fetch user
        var user = userRepository.findByPhoneNumber(phoneNumber)
                .orElseGet(() -> {
                    var u = new User();
                    u.setPhoneNumber(phoneNumber);
                    u.setBlocked(false);
                    return userRepository.save(u);
                });

        String token = userJwtService.generateToken(user);

        return new UserLoginResponse(token, user.getId());
    }
}

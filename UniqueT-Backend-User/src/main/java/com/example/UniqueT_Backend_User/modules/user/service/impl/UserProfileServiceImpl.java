package com.example.UniqueT_Backend_User.modules.user.service.impl;

import com.example.UniqueT_Backend_User.modules.user.dto.request.UserProfileUpdateRequest;
import com.example.UniqueT_Backend_User.modules.auth.model.User;
import com.example.UniqueT_Backend_User.modules.auth.repository.UserRepository;
import com.example.UniqueT_Backend_User.modules.auth.security.UserJwtService;
import com.example.UniqueT_Backend_User.modules.user.service.UserProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserProfileServiceImpl implements UserProfileService {

    private final UserRepository userRepository;
    private final UserJwtService userJwtService;

    @Override
    public void updateProfile(UserProfileUpdateRequest request) {

        Long userId = userJwtService.getCurrentUserId();
        
        if (userId == null) {
            throw new RuntimeException("Authentication required. Please provide a valid JWT token.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (request.getEmail() != null) {
            user.setEmail(request.getEmail());
        }

        if (request.getPhoneNumber() != null) {
            user.setPhoneNumber(request.getPhoneNumber());
        }

        userRepository.save(user);
    }
}

package com.example.UniqueT_Backend_User.modules.user.controller;

import com.example.UniqueT_Backend_User.modules.user.dto.request.UserProfileUpdateRequest;
import com.example.UniqueT_Backend_User.modules.user.service.UserProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/user/profile")
@RequiredArgsConstructor
public class UserProfileController {

    private final UserProfileService userProfileService;

    @PutMapping("/update")
    public ResponseEntity<?> updateProfile(
            @RequestBody UserProfileUpdateRequest request
    ) {
        log.info("Update profile request received: {}", request);
        userProfileService.updateProfile(request);
        return ResponseEntity.ok("Profile updated successfully");
    }
}

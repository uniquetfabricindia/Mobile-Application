package com.example.UniqueT_Backend_User.modules.user.service;

import com.example.UniqueT_Backend_User.modules.user.dto.request.UserProfileUpdateRequest;

public interface UserProfileService {

    void updateProfile(UserProfileUpdateRequest request);
}

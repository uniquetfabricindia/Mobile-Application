package com.example.UniqueT_Backend_User.modules.user.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserProfileUpdateRequest {

    private Long userId;
    private String email;
    private String phoneNumber;
}

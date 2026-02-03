package com.example.UniqueT_Backend_User.modules.auth.dto.request;

public class UserOtpRequest {
    private String phoneNumber;

    public UserOtpRequest() {
    }

    public UserOtpRequest(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
}

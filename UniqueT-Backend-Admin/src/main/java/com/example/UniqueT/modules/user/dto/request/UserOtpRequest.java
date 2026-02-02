package com.example.UniqueT.modules.user.dto.request;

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

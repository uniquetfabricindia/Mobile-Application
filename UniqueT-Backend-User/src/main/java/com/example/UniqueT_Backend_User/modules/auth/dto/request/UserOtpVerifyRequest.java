package com.example.UniqueT_Backend_User.modules.auth.dto.request;

public class UserOtpVerifyRequest {
    private String phoneNumber;
    private String otp;

    public UserOtpVerifyRequest() {
    }

    public UserOtpVerifyRequest(String phoneNumber, String otp) {
        this.phoneNumber = phoneNumber;
        this.otp = otp;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getOtp() {
        return otp;
    }

    public void setOtp(String otp) {
        this.otp = otp;
    }
}

package com.example.UniqueT.common;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ApiResponse<T> {
    private boolean success;
    private T data;

    public static <T> ApiResponse<T> success(T data) {
        return new ApiResponse<T>(true, data);
    }

    public static <T> ApiResponse<T> failure(T data) {
        return new ApiResponse<T>(false, data);
    }
}

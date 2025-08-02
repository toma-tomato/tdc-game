package com.ssafy.backend.auth.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class LoginRequest {
    @NotBlank(message = "소셜 로그인 제공자는 필수입니다.")
    private String provider;  // "google"

    @NotBlank(message = "소셜 ID는 필수입니다.")
    private String socialId;
}
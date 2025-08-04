package com.ssafy.backend.auth.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class NicknameRequest {
    @NotBlank(message = "소셜 ID는 필수입니다.")
    private String socialId;

    @NotBlank(message = "닉네임은 필수 입력값입니다.")
    @Size(min = 2, max = 8, message = "닉네임은 2-8자 사이여야 합니다.")
    @Pattern(regexp = "^[ㄱ-ㅎ가-힣a-zA-Z0-9_-]{2,8}$",
            message = "닉네임은 한글, 영문, 숫자, 특수문자 '_', '-'만 사용 가능합니다.")
    private String nickname;
}
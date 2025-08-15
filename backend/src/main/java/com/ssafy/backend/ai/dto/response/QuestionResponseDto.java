package com.ssafy.backend.ai.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class QuestionResponseDto {

    private String response; // "예", "아니오", "상관없음"

    public QuestionResponseDto(String response) {
        this.response = response;
    }
}
package com.ssafy.backend.game.dto;

import com.ssafy.backend.memory.AnswerStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnswerResponseDto {
    @Builder.Default
    private String event = "answer_send";
    private AnswerData data;

    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AnswerData {
        private Long senderId;
        private String questionText; // 원본 질문도 함께 전송
        private AnswerStatus answer;
        private boolean hasGuessAttempts; // 정답 시도 큐에 시도가 있는지 여부
    }
}



package com.ssafy.backend.game.dto;

import com.ssafy.backend.memory.QnA;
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
        private QnA qnA;
        private boolean hasGuessAttempts; // 정답 시도 큐에 시도가 있는지 여부
    }
}



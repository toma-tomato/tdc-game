package com.ssafy.backend.memory;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;

@Getter
@RequiredArgsConstructor
public class Player {
    private final long userId; // String -> long
    private final String nickname;
    @Setter
    private PlayerRole role; // HOST, PARTICIPANT
    private PlayerState state; // READY, PLAYING, DISCONNECTED
    private int answerAttempts = 3;  // 남은 정답 시도 횟수
}
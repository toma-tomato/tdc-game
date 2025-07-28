package com.example.websocket.domain;

import lombok.Getter;

@Getter
public class Player {
    private final long userId; // String -> long
    private final String nickname;
    private PlayerRole role; // HOST, PARTICIPANT
    private PlayerState state; // READY, PLAYING, DISCONNECTED
    private int answerAttempts;  // 남은 정답 시도 횟수

    public Player(long userId, String nickname) { // String -> long
        this.userId = userId;
        this.nickname = nickname;
        this.role = PlayerRole.PARTICIPANT;
        this.state = PlayerState.READY;
        this.answerAttempts = 3; // 기본값
    }

    // Getters and Setters
    public void setRole(PlayerRole role) {
        this.role = role;
    }

    public void setState(PlayerState state) {
        this.state = state;
    }

    public void setAnswerAttempts(int answerAttempts) {
        this.answerAttempts = answerAttempts;
    }
}
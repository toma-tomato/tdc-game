package com.example.websocket.domain;

public class AnswerAttempt {
    private final long userId;  // 정답 시도자
    private final String answerText;  // 정답 내용
    private AnswerStatus status; // PENDING, CORRECT, INCORRECT

    public AnswerAttempt(long userId, String answerText) { // String -> long
        this.userId = userId;
        this.answerText = answerText;
        this.status = AnswerStatus.PENDING;
    }

    // Getters and Setters
    public long getUserId() { return userId; } // String -> long
    public String getAnswerText() { return answerText; }
    public AnswerStatus getStatus() { return status; }
    public void setStatus(AnswerStatus status) { this.status = status; }
}
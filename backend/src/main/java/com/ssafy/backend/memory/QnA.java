package com.example.websocket.domain;

import lombok.Getter;

@Getter
public class QnA {
    private final String questionerId; // 질문자 ID
    private final String question; // 질문 내용
    private final AnswerStatus answer; // 답변 (예/아니오/상관없음/대기중)

    public QnA(String questionerId, String question, AnswerStatus answer) {
        this.questionerId = questionerId;
        this.question = question;
        this.answer = answer;
    }
}

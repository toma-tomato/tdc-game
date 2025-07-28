package com.example.websocket.domain;

import lombok.Getter;

@Getter
public class Problem {
    private final String problemId;
    private final String title;
    private final String content;
    private final String answer;
    private final String genre;
    private final Difficulty difficulty;
    private final Long creatorId; // 창작자 (기존 문제는 null)

    public Problem(String problemId, String title, String content, String answer,
                   String genre, Difficulty difficulty, Long creatorId) { // String -> Long
        this.problemId = problemId;
        this.title = title;
        this.content = content;
        this.answer = answer;
        this.genre = genre;
        this.difficulty = difficulty;
        this.creatorId = creatorId;
    }
}
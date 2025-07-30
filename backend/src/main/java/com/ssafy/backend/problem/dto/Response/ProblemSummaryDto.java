package com.ssafy.backend.problem.dto.Response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class ProblemSummaryDto {

    private String problemId;
    private String title;
    private String content;
    private String answer;
    private List<String> genres;
    private String difficulty;
    private creatorInfo creator;
    private Integer likes;
    private String source;

    public ProblemSummaryDto(String problemId, String title, String content, String answer, List<String> genres, String difficulty, creatorInfo creator, Integer likes, String source) {
        this.problemId = problemId;
        this.title = title;
        this.content = content;
        this.answer = answer;
        this.genres = genres;
        this.difficulty = difficulty;
        this.creator = creator;
        this.likes = likes;
        this.source = source;
    }

    @Getter
    @Builder
    @AllArgsConstructor
    public static class creatorInfo {
        private String id;
        private String nickname;
    }
}

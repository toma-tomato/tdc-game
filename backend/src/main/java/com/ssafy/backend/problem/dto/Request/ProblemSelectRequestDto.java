package com.ssafy.backend.problem.dto.Request;

import com.ssafy.backend.common.enums.Difficulty;
import com.ssafy.backend.common.enums.Source;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class ProblemSelectRequestDto {

    private String title;
    private String content;
    private String answer;
    private List<String> genres;
    private Difficulty difficulty;
    private CreatorInfo creator;
    private Source source;

    @Getter
    @Builder
    @AllArgsConstructor
    public static class CreatorInfo {
        private String id;
        private String nickname;
    }
}

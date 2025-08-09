package com.ssafy.backend.ai.dto.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AiProblemResponseDto {
        private String title;
        private String content;
        private String answer;
        private List<String> genres;
        private String difficulty;
}

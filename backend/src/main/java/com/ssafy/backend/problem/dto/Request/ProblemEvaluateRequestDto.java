package com.ssafy.backend.problem.dto.Request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProblemEvaluateRequestDto {

    private Long problemId; // 문제 아이디
    private boolean isLike; // 좋아요를 눌렀는지 여부
}

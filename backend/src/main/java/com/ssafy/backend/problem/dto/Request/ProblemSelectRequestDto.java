package com.ssafy.backend.problem.dto.Request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class ProblemSelectRequestDto {

    @NotBlank(message = "문제 ID는 필수입니다.")
    private String problemId;
}
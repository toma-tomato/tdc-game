package com.ssafy.backend.room.dto;

import com.ssafy.backend.memory.type.ProblemType;
import jakarta.validation.constraints.*;
import lombok.Getter;

@Getter
public class RoomCreateReqeustDto {
    // 문제 선택하면 자동 title 적용
    private String title;

    @Min(value = 2, message = "최소 인원은 2명입니다.")
    @Max(value = 6, message = "최대 인원은 6명입니다.")
    private int maxPlayers;

    @Min(value = 10, message = "최소 시간은 10분입니다.")
    @Max(value = 30, message = "최대 시간은 30분입니다.")
    private int timeLimit;

    @NotNull(message = "문제 타입은 필수입니다.")
    private ProblemType problemType;
}

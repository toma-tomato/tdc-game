package com.ssafy.backend.room.dto.response;

import com.ssafy.backend.memory.type.PlayerRole;
import com.ssafy.backend.memory.type.PlayerState;
import lombok.Getter;

@Getter
public class PlayerResponse {
    private Long playerId;
    private String nickname;
    private PlayerRole role;
    private PlayerState state;
}

package com.ssafy.backend.room.dto.response;

import com.ssafy.backend.memory.type.PlayerRole;
import com.ssafy.backend.memory.type.PlayerState;
import lombok.Getter;

@Getter
public class RoomSummaryResponse {
    private Long roomId;
    private String nickname;
    private PlayerRole role;
    private PlayerState state;

}

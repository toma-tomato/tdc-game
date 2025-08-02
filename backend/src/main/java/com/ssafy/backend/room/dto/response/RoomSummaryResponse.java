package com.ssafy.backend.room.dto.response;

import com.ssafy.backend.memory.Room;
import com.ssafy.backend.memory.type.RoomState;
import lombok.Builder;

@Builder
public class RoomSummaryResponse {
    private Long roomId;
    private String title;
    private int currentPlayers;
    private int maxPlayers;
    private RoomState state;

    public static RoomSummaryResponse from(final Room room) {
        return RoomSummaryResponse.builder()
                .roomId(room.getRoomId())
                .title(room.getTitle())
                .currentPlayers(room.getCurrentPlayerCount())
                .maxPlayers(room.getMaxPlayers())
                .state(room.getState())
                .build();
    }
}

package com.ssafy.backend.room.dto.response;

import com.ssafy.backend.memory.Player;
import java.util.ArrayList;
import java.util.Optional;
import com.ssafy.backend.memory.Room;
import com.ssafy.backend.memory.type.RoomState;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RoomInfoResponse {
    private Long roomId;
    private String title; // 문제 제목
    private int maxPlayers;
    private int currentPlayers; // 현재 방에 입장한 플레이어 수
    private int timeLimit;
    private RoomState state;
    private Long hostId;
    private List<Player> players;

    public static RoomInfoResponse from(Room room) {
        return RoomInfoResponse.builder()
                .roomId(room.getRoomId())
                .title(room.getTitle())
                .maxPlayers(room.getMaxPlayers())
                .currentPlayers(room.getCurrentPlayerCount())
                .timeLimit(room.getTimeLimit())
                .state(room.getState())
                .hostId(room.getHostId())
                .players(new ArrayList<>(room.getPlayers().values()))
                .build();
    }
}

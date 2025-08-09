package com.ssafy.backend.game.dto;

import com.ssafy.backend.memory.Player;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Builder
@Getter
public class PlayersUpdatedEvent {
    Long roomId;
    LeaveDto leaveDto;
    List<Player> players;

    // 웹소켓 응답용
    public static PlayersUpdatedEvent createPlayerUpdateEvent(PlayersUpdatedEvent event) {
        return PlayersUpdatedEvent.builder()
                .roomId(event.getRoomId())
                .leaveDto(event.getLeaveDto())
                .players(event.getPlayers())
                .build();
    }
}

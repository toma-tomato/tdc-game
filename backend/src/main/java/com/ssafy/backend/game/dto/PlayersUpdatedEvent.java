package com.ssafy.backend.game.dto;

import com.ssafy.backend.memory.Player;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Builder
@Getter
public class PlayersUpdatedEvent {
    private Long roomId;
    private LeaveDto leaveDto;
    private List<Player> players;
    private List<Long> turnOrder;
    private Boolean isForce;

    // 웹소켓 응답용
    public static PlayersUpdatedEvent createPlayerUpdateEvent(PlayersUpdatedEvent event) {
        return PlayersUpdatedEvent.builder()
                .roomId(event.getRoomId())
                .leaveDto(event.getLeaveDto())
                .players(event.getPlayers())
                .turnOrder(event.getTurnOrder())
                .build();
    }
}

package com.ssafy.backend.game.dto;

import com.ssafy.backend.memory.Player;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Builder
@Getter
public class PlayersUpdatedEvent {
    Long roomId;
    List<Player> players;
}

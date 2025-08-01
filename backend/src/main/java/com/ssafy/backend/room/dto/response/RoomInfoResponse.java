package com.ssafy.backend.room.dto.response;

import com.ssafy.backend.memory.type.RoomState;

import java.util.List;

public class RoomInfoResponse {
    private Long roomId;
    private String title; // 문제 제목
    private int maxPlayer;
    private int currentPlayers; // 현재 방에 입장한 플레이어 수
    private int timeLimit;
    private RoomState state;
    private List<PlayerResponse> players;
}

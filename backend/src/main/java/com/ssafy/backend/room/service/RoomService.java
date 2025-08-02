package com.ssafy.backend.room.service;

import com.ssafy.backend.memory.Player;
import com.ssafy.backend.memory.Room;
import com.ssafy.backend.memory.type.PlayerRole;
import com.ssafy.backend.memory.type.PlayerState;
import com.ssafy.backend.room.dto.request.RoomCreateRequest;
import com.ssafy.backend.room.dto.request.RoomJoinRequest;
import com.ssafy.backend.room.dto.request.RoomLeaveRequest;
import com.ssafy.backend.room.dto.response.RoomInfoResponse;
import com.ssafy.backend.room.dto.response.RoomListResponse;
import com.ssafy.backend.room.dto.response.RoomSummaryResponse;
import com.ssafy.backend.websocket.util.WebSocketUtils;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class RoomService { // 비즈니스 로직 처리
    private final RoomManagerService roomManagerService;

    // 방 생성 및 방장으로 입장
    public RoomInfoResponse createRoom(SimpMessageHeaderAccessor headerAccessor, RoomCreateRequest roomCreateRequest) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        String nickname = WebSocketUtils.getNicknameFromSession(headerAccessor);

        if (userId == null || nickname.isEmpty()) {
            throw new RuntimeException("로그인이 필요합니다.");
        }

        Room room = roomManagerService.createRoom(roomCreateRequest.getTitle(), roomCreateRequest.getMaxPlayers(),
                roomCreateRequest.getTimeLimit());

        // 방장 추가
        Player host = new Player(userId, nickname);
        host.setRole(PlayerRole.HOST);
        host.setState(PlayerState.READY); // 방장 상태를 ready로 두면 되나

        roomManagerService.setUserRoom(userId, room.getRoomId());
        room.addPlayer(host);
        return RoomInfoResponse.from(room);
    }

    // 방 입장
    public RoomInfoResponse joinRoom(SimpMessageHeaderAccessor headerAccessor, RoomJoinRequest roomJoinRequest) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        String nickname = WebSocketUtils.getNicknameFromSession(headerAccessor);

        if (userId == null || nickname.isEmpty()) {
            throw new RuntimeException("로그인이 필요합니다.");
        }

        Room room = roomManagerService.getRoom(roomJoinRequest.getRoomId());

        if (room == null) {
            throw new RuntimeException("방을 찾을 수 없습니다.");
        }
        if (room.getCurrentPlayerCount() >= room.getMaxPlayers()) {
            throw new RuntimeException("방이 가득 찼습니다.");
        }

        // 플레이어 추가
        Player player = new Player(userId, nickname);
        player.setRole(PlayerRole.PARTICIPANT);
        player.setState(PlayerState.DISCONNECTED);
        room.addPlayer(player);
        roomManagerService.setUserRoom(userId, room.getRoomId());

        return RoomInfoResponse.from(room);
    }

    // 방 퇴장
    public void leaveRoom(SimpMessageHeaderAccessor headerAccessor, RoomLeaveRequest roomLeaveReqeust) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        String nickname = WebSocketUtils.getNicknameFromSession(headerAccessor);

        if (userId == null || nickname.isEmpty()) {
            throw new RuntimeException("로그인이 필요합니다.");
        }

        Room room = roomManagerService.getRoom(roomLeaveReqeust.getRoomId());
        if (room == null) {
            throw new RuntimeException("방을 찾을 수 없습니다.");
        }

        // 플레이어 제거
        room.removePlayer(userId);
        roomManagerService.removeUserRoom(userId);

        if (room.isEmpty()) {
            roomManagerService.removeRoom(room.getRoomId());
        }
    }

    // 방 조회
    public RoomListResponse getAllRooms() {
        List<RoomSummaryResponse> rooms = roomManagerService.getAllRooms()
                .stream()
                .map(RoomSummaryResponse::from)
                .collect(Collectors.toList());

        return RoomListResponse.builder()
                .rooms(rooms)
                .totalCount(rooms.size())
                .build();
    }
}

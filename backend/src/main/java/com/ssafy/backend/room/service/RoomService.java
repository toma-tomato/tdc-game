package com.ssafy.backend.room.service;

import com.ssafy.backend.memory.Player;
import com.ssafy.backend.memory.Room;
import com.ssafy.backend.memory.type.PlayerRole;
import com.ssafy.backend.memory.type.PlayerState;
import com.ssafy.backend.room.dto.request.RoomCreateRequest;
import com.ssafy.backend.room.dto.response.RoomInfoResponse;
import com.ssafy.backend.websocket.util.WebSocketUtils;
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

        if(userId==null || nickname.isEmpty()){
            throw new RuntimeException("로그인이 필요합니다.");
        }

        Room room = roomManagerService.createRoom(roomCreateRequest.getTitle(), roomCreateRequest.getMaxPlayers(), roomCreateRequest.getTimeLimit());

        // 방장 추가
        Player host = new Player(userId, nickname);
        host.setRole(PlayerRole.HOST);
        host.setState(PlayerState.READY); // 방장 상태를 ready로 두면 되나

        roomManagerService.setUserRoom(userId, room.getRoomId());

        return null;
    }

    // 방 입장

    // 방 퇴장

    // 연결 해제 시 자동 방 나가기

    // 방 목록 조회

    // 방 정보 조회

}

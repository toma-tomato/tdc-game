package com.ssafy.backend.room.controller;

import com.ssafy.backend.memory.Room;
import com.ssafy.backend.room.dto.request.RoomCreateRequest;
import com.ssafy.backend.room.dto.request.RoomJoinRequest;
import com.ssafy.backend.room.dto.request.RoomLeaveRequest;
import com.ssafy.backend.room.dto.request.RoomListRequest;
import com.ssafy.backend.room.dto.response.RoomListResponse;
import com.ssafy.backend.room.dto.response.RoomResponse;
import com.ssafy.backend.room.service.RoomService;
import com.ssafy.backend.websocket.service.WebSocketNotificationService;
import com.ssafy.backend.websocket.util.WebSocketUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

@Slf4j
@Controller
@RequiredArgsConstructor
public class RoomController {
    private final RoomService roomService;
    private final WebSocketNotificationService webSocketNotificationService;

    // 방 생성
    @MessageMapping("/room/create")
    public void createRoom(@Payload RoomCreateRequest request, SimpMessageHeaderAccessor headerAccessor) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        String nickname = WebSocketUtils.getNicknameFromSession(headerAccessor);

        try {
            Room room = roomService.createRoom(request.getMaxPlayers(), request.getTimeLimit(), userId, nickname, request.getProblemInfo());

            // 방장에게는 정답 포함해서 전송
            RoomResponse hostResponse = RoomResponse.from(room, true);
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ROOM_CREATED", hostResponse);

            // 로비에는 정답 제외하고 전송
            RoomResponse lobbyResponse = RoomResponse.from(room, false);
            webSocketNotificationService.sendToTopic("/topic/lobby/room-created", "ROOM_CREATED", lobbyResponse);
        } catch (Exception e) {
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ERROR", e.getMessage());
        }
    }

    // 방 입장
    @MessageMapping("/room/join")
    public void joinRoom(@Payload RoomJoinRequest request, SimpMessageHeaderAccessor headerAccessor) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        String nickname = WebSocketUtils.getNicknameFromSession(headerAccessor);

        try {
            Room room = roomService.joinRoom(request.getRoomId(), userId, nickname);
            RoomResponse response = RoomResponse.from(room);

            // 본인에게 입장 성공 알림
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ROOM_JOINED", response);
            // 방의 모든 사람들에게 새 참가자 알림
            webSocketNotificationService.sendToTopic("/topic/room/" + request.getRoomId(), "PLAYER_JOINED", response);

            // 로비 업데이트
            webSocketNotificationService.sendToTopic("/topic/lobby", "ROOM_UPDATED", response);

        } catch (Exception e) {
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ERROR", e.getMessage());
        }
    }

    // 방 퇴장
    @MessageMapping("/room/leave")
    public void leaveRoom(@Payload RoomLeaveRequest request, SimpMessageHeaderAccessor headerAccessor) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);

        try {
            // 먼저 방에 있는 사람들에게 퇴장 예정 알림
            webSocketNotificationService.sendToTopic("/topic/room/" + request.getRoomId(), "PLAYER_LEAVING", userId);

            // 실제 퇴장 처리 (방장 변경 등 포함)
            Room updatedRoom = roomService.leaveRoom(request.getRoomId(), userId);

            // 방장이 변경되었다면 알림
            if (updatedRoom != null && updatedRoom.getHostId() != null) {
                webSocketNotificationService.sendToTopic("/topic/room/" + request.getRoomId(), "HOST_CHANGED",
                        RoomResponse.from(updatedRoom));
            }

            // 본인에게 퇴장 완료 알림
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ROOM_LEFT", "방에서 나왔습니다.");

            // 로비 업데이트
            webSocketNotificationService.sendToTopic("/topic/lobby", "ROOM_UPDATED",
                    updatedRoom != null ? RoomResponse.from(updatedRoom) : null);

        } catch (Exception e) {
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ERROR", e.getMessage());
        }
    }

    // 방 목록 조회
    @MessageMapping("/room/list")
    public void getRoomList(@Payload RoomListRequest roomListRequest, SimpMessageHeaderAccessor headerAccessor) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);

        try {
            // 요청이 null인 경우 기본값 사용
            if (roomListRequest == null) {
                roomListRequest = new RoomListRequest();
            }

            RoomListResponse response = roomService.getRooms(roomListRequest);
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ROOM_LIST", response);

        } catch (Exception e) {
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ERROR", e.getMessage());
        }
    }
}

package com.ssafy.backend.room.controller;

import com.ssafy.backend.room.dto.request.RoomCreateRequest;
import com.ssafy.backend.room.dto.request.RoomJoinRequest;
import com.ssafy.backend.room.dto.request.RoomLeaveRequest;
import com.ssafy.backend.room.dto.response.RoomInfoResponse;
import com.ssafy.backend.room.dto.response.RoomListResponse;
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

    @MessageMapping("/room/create")
    public void createRoom(@Payload RoomCreateRequest request, SimpMessageHeaderAccessor headerAccessor) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        try {
            RoomInfoResponse response = roomService.createRoom(headerAccessor, request);
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ROOM_CREATED", response);
        } catch (Exception e) {
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ERROR", e.getMessage());
        }
    }

    @MessageMapping("/room/join")
    public void joinRoom(@Payload RoomJoinRequest request, SimpMessageHeaderAccessor headerAccessor) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        try {
            RoomInfoResponse response = roomService.joinRoom(headerAccessor, request);
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ROOM_JOINED", response);

            // 방에 있는 모든 사람들에게 새 참가자 입장 알림
            webSocketNotificationService.sendToTopic("/topic/room/" + request.getRoomId(), "PLAYER_JOINED", response);
        } catch (Exception e) {
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ERROR", e.getMessage());
        }
    }

    @MessageMapping("/room/leave")
    public void leaveRoom(@Payload RoomLeaveRequest request, SimpMessageHeaderAccessor headerAccessor) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        try {
            // 방에 남은 사람들에게 퇴장 알림
            webSocketNotificationService.sendToTopic("/topic/room/" + request.getRoomId(), "PLAYER_LEFT", userId);

            roomService.leaveRoom(headerAccessor, request);
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ROOM_LEFT", "퇴장했습니다");
        } catch (Exception e) {
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ERROR", e.getMessage());
        }
    }

    @MessageMapping("/room/list")
    public void getRoomList(SimpMessageHeaderAccessor headerAccessor) {
        Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);
        try {
            RoomListResponse response = roomService.getAllRooms();
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ROOM_LIST", response);
        } catch (Exception e) {
            webSocketNotificationService.sendToUser(userId, "/queue/room", "ERROR", e.getMessage());
        }
    }
}

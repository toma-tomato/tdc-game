package com.ssafy.backend.room.controller;

import com.ssafy.backend.memory.Room;
import com.ssafy.backend.room.dto.RoomCreateReqeustDto;
import com.ssafy.backend.room.service.RoomService;
import com.ssafy.backend.websocket.service.WebSocketNotificationService;
import com.ssafy.backend.websocket.util.WebSocketUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;

@Slf4j
@RequiredArgsConstructor
public class RoomController {
    private final RoomService roomService;
    private final WebSocketNotificationService webSocketNotificationService;
    private final WebSocketUtils webSocketUtils;

    @MessageMapping("/room/create")
    public void createRoom(@Valid @Payload RoomCreateReqeustDto roomCreateReqeustDto, SimpMessageHeaderAccessor headerAccessor) {
        try {
            Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);

        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}

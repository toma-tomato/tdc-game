package com.ssafy.backend.websocket.listener;

import com.ssafy.backend.memory.Room;
import com.ssafy.backend.memory.repository.RoomRepository;
import com.ssafy.backend.room.dto.response.RoomResponse;
import com.ssafy.backend.room.service.RoomService;
import com.ssafy.backend.websocket.service.WebSocketNotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

@Component
@Slf4j
@RequiredArgsConstructor
public class WebSocketEventListener {
    private final RoomRepository roomRepository;
    private final RoomService roomService;
    private final WebSocketNotificationService webSocketNotificationService;

    // STOMP 프로토콜의 native header로 전달됨
    // SessionConnectEvent 발생 시 수동으로 꺼내서 sessionAttributes에 넣어줘야 이후 메시지 핸들러(@MessageMapping)에서도 접근 가능
    @EventListener
    public void handleSessionConnected(SessionConnectEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        String userId = accessor.getFirstNativeHeader("userId");
        if (userId != null) {
            accessor.getSessionAttributes().put("userId", Long.valueOf(userId));
            log.info("✅ WebSocket 연결됨 - userId: {}", userId);
        } else {
            log.info("❌ userId가 없음");
        }
    }

    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        Long userId = (Long) accessor.getSessionAttributes().get("userId");

        if (userId != null) {
            Long currentRoomId = roomRepository.getCurrentRoom(userId);
            try {
                Room updatedRoom = roomService.leaveRoom(currentRoomId, userId);
                webSocketNotificationService.sendToTopic("/topic/room/" + currentRoomId, "PLAYER_DISCONNECTED", userId);

                if (updatedRoom != null) {
                    webSocketNotificationService.sendToTopic("/topic/room/" + currentRoomId, "HOST_CHANGED",
                            RoomResponse.from(updatedRoom));
                }
            } catch (Exception e) {
                log.error("연결 해제 시 방 퇴장 처리 실패: userId={}, roomId={}", userId, currentRoomId, e);
            }
        }
    }
}



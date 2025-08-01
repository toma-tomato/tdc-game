package com.ssafy.backend.websocket.listener;

import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

@Component
@Slf4j
public class WebSocketEventListener {

    // STOMP 연결이 들어올 때 호출 -> /ws에 CONNECT할 때
    @EventListener
    public void handleSessionConnected(SessionConnectEvent event) {
        // STOMP 명령어와 헤더에 접근하기 위함
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        // userId 꺼냄
        String userId = accessor.getFirstNativeHeader("userId");
        if (userId != null) {
            // @MessageMapping에서 SimpMessageHeaderAccessor를 통해 session에서 꺼내 쓸 수 있음
            accessor.getSessionAttributes().put("userId", Long.valueOf(userId));
            log.info("✅ WebSocket 연결됨 - userId: {}", userId);
        } else {
            log.info("❌ userId가 없음");
        }
    }

    @EventListener // 연결 끊어졌을 때
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        log.info("❌ WebSocket DISCONNECTED: Session ID = {}", event.getSessionId());
    }
}


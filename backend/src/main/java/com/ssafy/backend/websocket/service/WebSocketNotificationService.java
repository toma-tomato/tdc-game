package com.ssafy.backend.websocket.service;

import com.ssafy.backend.common.response.WebSocketResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class WebSocketNotificationService {
    // STOMP 메시지 전송용
    private final SimpMessagingTemplate messagingTemplate;

    private <T> WebSocketResponse<T> buildResponse(String eventType, T payload) {
        return new WebSocketResponse<>(eventType, payload);
    }

    public void sendToUser(Long userId, String destination, String eventType, Object payload) {
        messagingTemplate.convertAndSendToUser(
                String.valueOf(userId),
                destination,
                buildResponse(eventType, payload)
        );
    }

    public void sendToTopic(String destination, String eventType, Object payload) {
        messagingTemplate.convertAndSend(
                destination,
                buildResponse(eventType, payload)
        );
    }
}

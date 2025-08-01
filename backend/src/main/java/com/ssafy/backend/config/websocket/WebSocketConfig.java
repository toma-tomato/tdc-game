package com.ssafy.backend.config.websocket;

import com.ssafy.backend.websocket.handler.CustomHandshakeHandler;
import com.ssafy.backend.websocket.interceptor.LoggingChannelInterceptor;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker
//@RequiredArgsConstructor(onConstructor_ = @Autowired)
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

//    private final CustomHandshakeHandler customHandshakeHandler;

    // 클라이언트가 메시지를 보낼 때 사용할 endpoint 설정 (즉, /app)
    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        config.enableSimpleBroker("/topic"); // 브로드캐스트 - 메시지 송신용
        config.setApplicationDestinationPrefixes("/app"); // 클라 -> 서버
        config.setUserDestinationPrefix("/user");
    }

    // WebSocket 연결을 위한 엔드포인트 등록
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws") // 클라이언트 연결 엔드포인트
                .setAllowedOriginPatterns("*") // CORS 허용
//                .setHandshakeHandler(customHandshakeHandler)
                .withSockJS(); // SockJS fallback 지원
    }
//
//    // 서버가 부팅될 때 한 번 실행됨
//    // Interceptor가 클라이언트의 STOMP 요청이 들어왔을 때 가로채서 처리 후 @MessageMapping or Broker로 전달
//    @Override
//    public void configureClientInboundChannel(ChannelRegistration registration) {
//        registration.interceptors(new LoggingChannelInterceptor());
//    }
}

package com.ssafy.backend.ai.config;

import com.ssafy.backend.ai.service.AiRoomService;
import com.ssafy.backend.ai.service.AiUserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Slf4j
@Configuration
@RequiredArgsConstructor
public class AiInitializer {
    
    private final AiRoomService aiRoomService;
    private final AiUserService aiUserService;
    
    @Bean
    public ApplicationRunner initializeAiComponents() {
        return args -> {
            try {
                // 잠시 대기 (DB 초기화 완료 후)
                Thread.sleep(3000);
                
                // AI 유저와 방 보장 (항상 3개의 AI 방이 존재하도록)
                aiUserService.ensureAiUsersAndRooms();
                log.info("✅ AI 유저 및 방 초기화 완료");
                
            } catch (Exception e) {
                log.error("❌ AI 초기화 실패: {}", e.getMessage(), e);
            }
        };
    }
}
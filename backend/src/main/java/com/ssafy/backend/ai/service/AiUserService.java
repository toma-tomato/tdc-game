package com.ssafy.backend.ai.service;

import com.ssafy.backend.common.enums.SocialProvider;
import com.ssafy.backend.entity.User;
import com.ssafy.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.context.ApplicationContext;

import jakarta.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class AiUserService {
    
    private final UserRepository userRepository;
    private final ApplicationContext applicationContext;
    
    private static final List<String> AI_NICKNAMES = Arrays.asList("AI탐정1", "AI탐정2", "AI탐정3");
    private static final List<String> AI_SOCIAL_IDS = Arrays.asList("ai1_social_id", "ai2_social_id", "ai3_social_id");
    
    @PostConstruct
    @Transactional
    public void initializeAiUsers() {
        for (int i = 0; i < AI_SOCIAL_IDS.size(); i++) {
            String socialId = AI_SOCIAL_IDS.get(i);
            String nickname = AI_NICKNAMES.get(i);
            
            if (!userRepository.existsBySocialIdAndProvider(socialId, SocialProvider.AI)) {
                User aiUser = User.builder()
                        .socialId(socialId)
                        .provider(SocialProvider.AI)
                        .nickname(nickname)
                        .createdAt(LocalDateTime.now())
                        .deleted(false)
                        .role("AI")
                        .build();
                
                userRepository.save(aiUser);
                log.info("AI 유저 생성됨: {}", nickname);
            }
        }
    }
    
    @Transactional
    public void ensureAiUsersAndRooms() {
        // AI 유저가 부족하면 생성
        for (int i = 0; i < AI_SOCIAL_IDS.size(); i++) {
            String socialId = AI_SOCIAL_IDS.get(i);
            String nickname = AI_NICKNAMES.get(i);
            
            if (!userRepository.existsBySocialIdAndProvider(socialId, SocialProvider.AI)) {
                User aiUser = User.builder()
                        .socialId(socialId)
                        .provider(SocialProvider.AI)
                        .nickname(nickname)
                        .createdAt(LocalDateTime.now())
                        .deleted(false)
                        .role("AI")
                        .build();
                
                userRepository.save(aiUser);
                log.info("AI 유저 생성됨: {}", nickname);
            }
        }
        
        // 모든 AI 유저에 대해 방이 있는지 확인하고 없으면 생성
        try {
            AiRoomService aiRoomService = applicationContext.getBean(AiRoomService.class);
            aiRoomService.ensureAllAiRooms();
        } catch (Exception e) {
            log.error("AI 방 생성 중 오류: {}", e.getMessage(), e);
        }
    }
    
    @Transactional(readOnly = true)
    public List<User> getAllAiUsers() {
        return userRepository.findAllByProvider(SocialProvider.AI);
    }
    
    @Transactional(readOnly = true)
    public boolean isAiUser(Long userId) {
        return userRepository.findById(userId)
                .map(user -> SocialProvider.AI.equals(user.getProvider()))
                .orElse(false);
    }
}
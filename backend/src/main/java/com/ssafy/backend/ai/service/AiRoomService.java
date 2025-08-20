package com.ssafy.backend.ai.service;

import com.ssafy.backend.entity.User;
import com.ssafy.backend.memory.Player;
import com.ssafy.backend.memory.Room;
import com.ssafy.backend.memory.repository.RoomRepository;
import com.ssafy.backend.memory.type.PlayerRole;
import com.ssafy.backend.memory.type.PlayerState;
import com.ssafy.backend.memory.type.ReadyState;
import com.ssafy.backend.memory.type.RoomState;
import com.ssafy.backend.problem.service.ProblemService;
import com.ssafy.backend.entity.Problem;
import com.ssafy.backend.room.dto.response.RoomResponse;
import com.ssafy.backend.websocket.service.WebSocketNotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class AiRoomService {
    
    private final AiUserService aiUserService;
    private final RoomRepository roomRepository;
    private final ProblemService problemService;
    private final WebSocketNotificationService webSocketNotificationService;
    
    public void createAiRooms() {
        try {
            List<User> aiUsers = aiUserService.getAllAiUsers();
            
            for (User aiUser : aiUsers) {
                Long existingRoom = roomRepository.getCurrentRoom(aiUser.getUserId());
                if (existingRoom != null) {
                    log.info("AI 유저 {}는 이미 방 {}에 있습니다.", aiUser.getNickname(), existingRoom);
                    continue;
                }
                
                createSingleAiRoom(aiUser);
                log.info("AI 방 생성됨: AI Host: {}", aiUser.getNickname());
            }
            
        } catch (Exception e) {
            log.error("AI 방 생성 중 오류 발생", e);
        }
    }
    
    public void ensureAllAiRooms() {
        try {
            List<User> aiUsers = aiUserService.getAllAiUsers();
            log.info("현재 AI 유저 수: {}", aiUsers.size());
            
            int createdRooms = 0;
            for (User aiUser : aiUsers) {
                Long existingRoom = roomRepository.getCurrentRoom(aiUser.getUserId());
                if (existingRoom == null) {
                    createSingleAiRoom(aiUser);
                    createdRooms++;
                    log.info("AI 방 생성됨: AI Host: {}", aiUser.getNickname());
                } else {
                    log.info("AI 유저 {}는 이미 방 {}에 있습니다.", aiUser.getNickname(), existingRoom);
                }
            }
            
            log.info("총 {}개의 새로운 AI 방이 생성되었습니다.", createdRooms);
            
        } catch (Exception e) {
            log.error("AI 방 보장 중 오류 발생", e);
        }
    }
    
    private void createSingleAiRoom(User aiUser) {
        try {
            log.info("AI 방 생성 시작: AI 유저 {} (ID: {})", aiUser.getNickname(), aiUser.getUserId());
            
            Long roomId = roomRepository.getNextRoomId();
            log.info("새로운 방 ID 할당: {}", roomId);
            
            Room room = new Room(roomId, 6, 30);
            room.setState(RoomState.WAITING);
            
            Player aiHost = new Player(aiUser.getUserId(), aiUser.getNickname());
            aiHost.setRole(PlayerRole.HOST);
            aiHost.setState(PlayerState.READY);
            aiHost.setReadyState(ReadyState.READY);
            
            room.getPlayers().put(aiUser.getUserId(), aiHost);
            room.getPlayerOrder().add(aiUser.getUserId());
            room.setHostId(aiUser.getUserId());
            
            log.info("AI 호스트 설정 완료: {}", aiUser.getNickname());
            
            // DB에서 랜덤 문제 선택하되, 문제가 없어도 방은 생성
            Problem randomProblem = problemService.getRandomProblem();
            if (randomProblem != null) {
                log.info("DB에서 문제 선택: {}", randomProblem.getTitle());
                // 간단한 Memory Problem 생성 (필수 필드만)
                com.ssafy.backend.memory.Problem memoryProblem = com.ssafy.backend.memory.Problem.builder()
                        .problemId(randomProblem.getId().toString())
                        .title(randomProblem.getTitle())
                        .content(randomProblem.getContent())
                        .answer(randomProblem.getAnswer())
                        .source(randomProblem.getSource())
                        .creatorId(randomProblem.getCreatorId() != null ? randomProblem.getCreatorId() : 0L)
                        .nickname("시스템")
                        .build();
                room.setSelectedProblem(memoryProblem);
                log.info("방에 문제 설정 완료: {}", memoryProblem.getTitle());
            } else {
                log.warn("DB에 문제가 없습니다. 문제 없이 AI 방을 생성합니다.");
            }
            
            roomRepository.save(room);
            roomRepository.setUserRoom(aiUser.getUserId(), roomId);
            
            log.info("✅ AI 방 생성 완료: 방 ID {}, 호스트: {}, 최대인원: 6명, 시간: 30분", 
                    roomId, aiUser.getNickname());
                    
        } catch (Exception e) {
            log.error("❌ AI 방 생성 실패: AI 유저 {}, 오류: {}", aiUser.getNickname(), e.getMessage(), e);
            throw e;
        }
    }
    
    public boolean isAiRoom(Long roomId) {
        Room room = roomRepository.findById(roomId);
        if (room == null) {
            return false;
        }
        
        return aiUserService.isAiUser(room.getHostId());
    }
    
    public void updateRoomProblemAfterGame(Long roomId) {
        Room room = roomRepository.findById(roomId);
        if (room != null && isAiRoom(roomId)) {
            Problem randomProblem = problemService.getRandomProblem();
            if (randomProblem != null) {
                // 간단한 Memory Problem 생성 (필수 필드만)
                com.ssafy.backend.memory.Problem memoryProblem = com.ssafy.backend.memory.Problem.builder()
                        .problemId(randomProblem.getId().toString())
                        .title(randomProblem.getTitle())
                        .content(randomProblem.getContent())
                        .answer(randomProblem.getAnswer())
                        .source(randomProblem.getSource())
                        .creatorId(randomProblem.getCreatorId() != null ? randomProblem.getCreatorId() : 0L)
                        .nickname("시스템")
                        .build();
                room.setSelectedProblem(memoryProblem);
                
                // 방 상태를 대기로 변경하고 게임 정보 초기화
                room.setState(RoomState.WAITING);
                room.setCurrentGame(null);
                
                // 변경사항 저장
                roomRepository.save(room);
                
                // 방에 있는 모든 플레이어에게 업데이트된 방 정보 전송
                // 호스트에게는 정답 포함, 일반 참가자에게는 정답 제외
                for (Long playerId : room.getPlayers().keySet()) {
                    boolean isHost = playerId.equals(room.getHostId());
                    RoomResponse roomResponse = RoomResponse.from(room, isHost);
                    webSocketNotificationService.sendToUser(playerId, "/queue/room", "ROOM_UPDATED", roomResponse);
                }
                
                log.info("AI 방 {}의 문제가 교체되었습니다: {}", roomId, memoryProblem.getTitle());
            }
        }
    }
}
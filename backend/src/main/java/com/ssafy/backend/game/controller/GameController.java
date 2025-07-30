package com.ssafy.backend.game.controller;

import com.ssafy.backend.game.dto.GameStartResponseDto;
import com.ssafy.backend.game.service.GameService;
import com.ssafy.backend.websocket.service.WebSocketNotificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
@Slf4j
@Tag(name = "GameController", description = "게임 진행 관련 기능")
public class GameController {

    private final GameService gameService;
    private final WebSocketNotificationService webSocketNotificationService;
//    private final RoomService roomService;
//    private final LobbyService lobbyService;

    /**
     * 게임 시작
     */
    @Operation(description = "게임 시작")
    @MessageMapping("/game/{roomId}/start")
    public void startGame(@DestinationVariable Long roomId, @Payload Long userId) { // todo; jwtToken
        log.info("게임 시작 요청: {}", userId);
        try {
            GameStartResponseDto result = gameService.startGame(roomId, userId);
            if (result.isSuccess()) {
                log.info("게임 시작 성공: roomId={}", roomId);

                // 방에 있는 모든 사용자에게 게임 시작 알림
                webSocketNotificationService.sendToTopic(
                        "/topic/game/" + roomId + "/game-started",
                        "game-started", result.getGameInfo())
                ;

                log.info("게임 시작 성공 response {}", result.getGameInfo().getData());
                // todo; 로비에 방 상태 변경 알림 (게임 중으로 표시)
/*                List<RoomInfoDto> updatedRooms = lobbyService.getAllRooms();
                messagingTemplate.convertAndSend(
                        "/sub/lobby/rooms-updated",
                        updatedRooms
                );*/
            } else {
                log.warn("게임 시작 실패: userId={}, roomId={}, reason={}",
                        userId, roomId, result.getErrorMessage());

                // 실패 시 요청자에게만 에러 전송
                webSocketNotificationService.sendToUser(
                        userId, // todo; token 관련으로 update 예정
                        "/error",
                        "game-started",
                        "게임 시작 실패: " + result.getErrorMessage()
                );
            }
        } catch (
                Exception e) {
            log.error("게임 시작 처리 중 예외: userId={}, roomId={}, error={}",
                    userId, roomId, e.getMessage());

            webSocketNotificationService.sendToUser(
                    userId, //todo; token
                    "/error",
                    "game-started",
                    "게임 시작 중 오류가 발생했습니다."
            );
        }
    }
/**
 * 로비 입장 처리
 * 역할: 메시지 수신 → 서비스 호출 → 결과 전송
 */
//    @Operation(description = "로비 입장", method = "MESSAGE")
//    @MessageMapping("/lobby/join")
//    public void joinLobby(LobbyJoinRequestDto requestDto) {
//        log.debug("로비 입장 요청: {}", requestDto);
//
//        try {
//            // 1. 서비스에서 비즈니스 로직 처리
//            LobbyJoinResult result = lobbyService.joinLobby(requestDto);
//
//            if (result.isSuccess()) {
//                // 2-1. 성공 시: 개인에게 방 목록 전송
//                messagingTemplate.convertAndSendToUser(
//                        requestDto.getUserId(),
//                        "/sub/lobby/rooms",
//                        result.getRooms()
//                );
//            } else {
//                // 2-2. 실패 시: 개인에게 에러 전송
//                messagingTemplate.convertAndSendToUser(
//                        requestDto.getUserId(),
//                        "/sub/error",
//                        new ErrorResponseDto(result.getErrorMessage())
//                );
//            }
//
//        } catch (Exception e) {
//            log.error("로비 입장 처리 중 오류: userId={}, error={}", requestDto.getUserId(), e.getMessage());
//            // 예외 발생 시 에러 메시지 전송
//            messagingTemplate.convertAndSendToUser(
//                    requestDto.getUserId(),
//                    "/sub/error",
//                    new ErrorResponseDto("로비 입장 중 오류가 발생했습니다.")
//            );
//        }
//    }

//    /**
//     * 방 입장 처리
//     */
//    @Operation(description = "방 입장", method = "MESSAGE")
//    @MessageMapping("/room/join")
//    public void joinRoom(RoomJoinRequestDto requestDto) {
//        log.debug("방 입장 요청: {}", requestDto);
//
//        try {
//            // 1. 서비스에서 방 입장 처리
//            RoomJoinResult result = roomService.joinRoom(requestDto);
//
//            if (result.isSuccess()) {
//                // 2-1. 입장한 사용자에게 방 정보 전송
//                messagingTemplate.convertAndSendToUser(
//                        requestDto.getUserId(),
//                        "/sub/room/joined",
//                        result.getRoomInfo()
//                );
//
//                // 2-2. 방에 있는 모든 사용자에게 새 참가자 알림
//                messagingTemplate.convertAndSend(
//                        "/sub/room/" + requestDto.getRoomId() + "/player-joined",
//                        new PlayerJoinedResponseDto(requestDto.getUserId(), result.getPlayers())
//                );
//
//                // 2-3. 로비에 방 목록 업데이트 알림
//                List<RoomInfoDto> updatedRooms = lobbyService.getAllRooms();
//                messagingTemplate.convertAndSend(
//                        "/sub/lobby/rooms-updated",
//                        updatedRooms
//                );
//
//            } else {
//                // 3. 실패 시 개인에게 에러 전송
//                messagingTemplate.convertAndSendToUser(
//                        requestDto.getUserId(),
//                        "/sub/error",
//                        new ErrorResponseDto(result.getErrorMessage())
//                );
//            }
//
//        } catch (Exception e) {
//            log.error("방 입장 처리 중 오류: {}", e.getMessage());
//            messagingTemplate.convertAndSendToUser(
//                    requestDto.getUserId(),
//                    "/sub/error",
//                    new ErrorResponseDto("방 입장 중 오류가 발생했습니다.")
//            );
//        }
//    }

//    /**
//     * 방 나가기 처리
//     */
//    @Operation(description = "방 나가기", method = "MESSAGE")
//    @MessageMapping("/room/leave")
//    public void leaveRoom(RoomLeaveRequestDto requestDto) {
//        log.debug("방 나가기 요청: {}", requestDto);
//
//        try {
//            // 1. 서비스에서 방 나가기 처리
//            RoomLeaveResult result = roomService.leaveRoom(requestDto);
//
//            if (result.isSuccess()) {
//                // 2-1. 방에 남은 사용자들에게 퇴장 알림
//                messagingTemplate.convertAndSend(
//                        "/sub/room/" + requestDto.getRoomId() + "/player-left",
//                        new PlayerLeftResponseDto(requestDto.getUserId())
//                );
//
//                // 2-2. 로비 방 목록 업데이트
//                List<RoomInfoDto> updatedRooms = lobbyService.getAllRooms();
//                messagingTemplate.convertAndSend(
//                        "/sub/lobby/rooms-updated",
//                        updatedRooms
//                );
//            }
//
//        } catch (Exception e) {
//            log.error("방 나가기 처리 중 오류: {}", e.getMessage());
//        }
//    }
//
//    /**
//     * 준비 상태 토글
//     */
//    @Operation(description = "준비 상태 변경", method = "MESSAGE")
//    @MessageMapping("/room/ready")
//    public void toggleReady(ReadyToggleRequestDto requestDto) {
//        log.debug("준비 상태 변경 요청: {}", requestDto);
//
//        try {
//            // 1. 서비스에서 준비 상태 토글 처리
//            ReadyToggleResult result = roomService.toggleReady(requestDto);
//
//            if (result.isSuccess()) {
//                // 2. 방에 있는 모든 사용자에게 준비 상태 변경 알림
//                messagingTemplate.convertAndSend(
//                        "/sub/room/" + requestDto.getRoomId() + "/ready-changed",
//                        new ReadyChangedResponseDto(requestDto.getUserId(), result.getPlayers())
//                );
//            } else {
//                // 3. 실패 시 개인에게 에러 전송
//                messagingTemplate.convertAndSendToUser(
//                        requestDto.getUserId(),
//                        "/sub/error",
//                        new ErrorResponseDto(result.getErrorMessage())
//                );
//            }
//
//        } catch (Exception e) {
//            log.error("준비 상태 변경 중 오류: {}", e.getMessage());
//            messagingTemplate.convertAndSendToUser(
//                    requestDto.getUserId(),
//                    "/sub/error",
//                    new ErrorResponseDto("준비 상태 변경 중 오류가 발생했습니다.")
//            );
//        }
//    }

//    /**
//     * 게임 중 답변 제출
//     */
//    @Operation(description = "답변 제출", method = "MESSAGE")
//    @MessageMapping("/game/answer")
//    public void submitAnswer(AnswerSubmitRequestDto requestDto) {
//        log.debug("답변 제출: {}", requestDto);
//
//        try {
//            // 1. 서비스에서 답변 처리
//            AnswerResult result = gameService.submitAnswer(requestDto);
//
//            // 2-1. 답변한 사용자에게 결과 전송 (정답/오답)
//            messagingTemplate.convertAndSendToUser(
//                    requestDto.getUserId(),
//                    "/sub/game/answer-result",
//                    new AnswerResultResponseDto(result.isCorrect(), result.getMessage())
//            );
//
//            // 2-2. 다른 플레이어들에게는 "답변 제출됨"만 알림 (내용은 숨김)
//            messagingTemplate.convertAndSend(
//                    "/sub/room/" + requestDto.getRoomId() + "/player-answered",
//                    new PlayerAnsweredResponseDto(requestDto.getUserId())
//            );
//
//            // 2-3. 정답인 경우 전체에게 정답 공개 및 다음 턴 진행
//            if (result.isCorrect()) {
//                messagingTemplate.convertAndSend(
//                        "/sub/room/" + requestDto.getRoomId() + "/correct-answer",
//                        new CorrectAnswerResponseDto(requestDto.getUserId(), requestDto.getAnswer())
//                );
//
//                // 다음 턴 정보 전송
//                if (result.getNextTurnInfo() != null) {
//                    messagingTemplate.convertAndSend(
//                            "/sub/room/" + requestDto.getRoomId() + "/next-turn",
//                            result.getNextTurnInfo()
//                    );
//                }
//            }
//
//        } catch (Exception e) {
//            log.error("답변 처리 중 오류: {}", e.getMessage());
//            messagingTemplate.convertAndSendToUser(
//                    requestDto.getUserId(),
//                    "/sub/error",
//                    new ErrorResponseDto("답변 처리 중 오류가 발생했습니다.")
//            );
//        }
//    }
//
//    /**
//     * 연결 해제 시 자동 호출
//     * 연결 상태 추적 및 정리 작업
//     */
//    @EventListener
//    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
//        try {
//            // 세션에서 사용자 정보 추출 (연결 시 저장했다고 가정)
//            String userId = (String) event.getSessionAttributes().get("userId");
//            String currentRoomId = (String) event.getSessionAttributes().get("currentRoomId");
//
//            if (userId != null) {
//                log.info("사용자 연결 해제: userId={}, roomId={}", userId, currentRoomId);
//
//                // 1. 서비스에서 연결 해제 처리
//                DisconnectResult result = roomService.handleDisconnect(userId, currentRoomId);
//
//                if (result.wasInRoom()) {
//                    // 2. 방에 있었다면 다른 사용자들에게 알림
//                    messagingTemplate.convertAndSend(
//                            "/sub/room/" + currentRoomId + "/player-disconnected",
//                            new PlayerDisconnectedResponseDto(userId)
//                    );
//
//                    // 3. 게임 중이었다면 게임 로직 처리
//                    if (result.wasInGame()) {
//                        gameService.handlePlayerDisconnected(currentRoomId, userId);
//
//                        // 게임 상태 변경 알림
//                        messagingTemplate.convertAndSend(
//                                "/sub/room/" + currentRoomId + "/game-state-changed",
//                                result.getGameStateInfo()
//                        );
//                    }
//
//                    // 4. 로비 방 목록 업데이트
//                    List<RoomInfoDto> updatedRooms = lobbyService.getAllRooms();
//                    messagingTemplate.convertAndSend(
//                            "/sub/lobby/rooms-updated",
//                            updatedRooms
//                    );
//                }
//            }
//
//        } catch (Exception e) {
//            log.error("연결 해제 처리 중 오류: {}", e.getMessage());
//        }
//    }
}


package com.ssafy.backend.room.controller;

import com.ssafy.backend.memory.Room;
import com.ssafy.backend.problem.dto.Request.ProblemSelectRequestDto;
import com.ssafy.backend.problem.dto.Response.ProblemSelectResponseDto;
import com.ssafy.backend.problem.service.ProblemSelectService;
import com.ssafy.backend.room.dto.RoomCreateReqeustDto;
import com.ssafy.backend.room.service.RoomService;
import com.ssafy.backend.websocket.service.WebSocketNotificationService;
import com.ssafy.backend.websocket.util.WebSocketUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

@Slf4j
@RequiredArgsConstructor
public class RoomController {
    private final RoomService roomService;
    private final WebSocketNotificationService webSocketNotificationService;
    private final WebSocketUtils webSocketUtils;

    private final ProblemSelectService problemSelectService;


    @MessageMapping("/room/create")
    public void createRoom(@Valid @Payload RoomCreateReqeustDto roomCreateReqeustDto, SimpMessageHeaderAccessor headerAccessor) {
        try {
            Long userId = WebSocketUtils.getUserIdFromSession(headerAccessor);

        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }


    @PostMapping("api/rooms/{roomId}/problem")
    public ResponseEntity<ProblemSelectResponseDto> selectProblem(
            @PathVariable long roomId,
            @RequestBody ProblemSelectRequestDto request,
            @RequestHeader("X-USER-ID") long userId
    ) {
        ProblemSelectResponseDto response = problemSelectService.selectProblem(roomId, userId, Long.valueOf(request.getProblemId()));
        return ResponseEntity.ok(response);
    }
}

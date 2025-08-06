package com.ssafy.backend.room.dto.request;

import lombok.Getter;

@Getter
public class ReadyStatusChangeRequest {
    private Long roomId;
    private String readyState; // "READY" 또는 "WAITING"
}

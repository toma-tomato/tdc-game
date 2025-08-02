package com.ssafy.backend.room.dto.response;

import java.util.List;
import lombok.Builder;

@Builder
public class RoomListResponse {
    private List<RoomSummaryResponse> rooms;
    private int totalCount;
}

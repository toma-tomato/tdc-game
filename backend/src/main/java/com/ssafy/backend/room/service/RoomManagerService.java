package com.ssafy.backend.room.service;

import com.ssafy.backend.memory.Room;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
@RequiredArgsConstructor
public class RoomManagerService { // 데이터 관리
    // 방 저장소: 방 ID를 키로 Room 객체를 저장
    private final ConcurrentHashMap<Long, Room> rooms = new ConcurrentHashMap<>();
    // 사용자-방 매핑 저장소: 사용자가 현재 어느 방에 있는지 추적 (사용자 ID, 방 ID)
    private final ConcurrentHashMap<Long, Long> userToRoom = new ConcurrentHashMap<>();
    // 방 번호 생성기: 고유한 방ID를 순차적으로 생성 -> 수정 필요
    private final AtomicLong roomIdGenerator = new AtomicLong(1000);


    // title -> 문제 제목으로 수정 예정
    // 방 생성
    public Room createRoom(String title, int maxPlayers, int timeLimit) {
        Long roomId = roomIdGenerator.getAndIncrement();
        Room room = new Room(roomId, title, maxPlayers, timeLimit);
        rooms.put(roomId, room);
        return room;
    }

    // 방ID로 특정 방 조회
    public Room getRoom(Long roomId) {
        return rooms.get(roomId);
    }

    // 방 삭제
    public void removeRoom(Long roomId) {
        // 방 저장소에서 방ID 삭제
        Room room = rooms.remove(roomId);
        if(room != null) {
            room.getPlayers().keySet().forEach(userToRoom::remove);
            // room.getPlayers() : 방ID를 가진 플레이어
            // keySet() : Map에서 모든 키를 뽑아 내는 메서드
            // userToRoom::remove : 사용자-방 저장소에서 삭제
        }
        // Room 객체 자체는 GC가 삭제
    }

    // 방 전체 목록 조회
    public List<Room> getAllRooms() {
        // 방 저장소 복사해서 반환
        return new ArrayList<>(rooms.values());
    }

    // 사용자가 방에 들어오기
    public void setUserRoom(Long userId, Long roomId) {
        userToRoom.put(userId, roomId);
    }

    // 사용자가 방에서 나가기
    public void removeUserRoom(Long userId) {
        userToRoom.remove(userId);
    }

    // 사용자가 있는 방 찾기
    public Long getCurrentRoom(Long userId) {
        return userToRoom.get(userId);
    }

}
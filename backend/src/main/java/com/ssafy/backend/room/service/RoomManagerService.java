package com.ssafy.backend.room.service;

import com.ssafy.backend.memory.Player;
import com.ssafy.backend.memory.Room;
import com.ssafy.backend.repository.memory.api.RoomRepository;
import com.ssafy.backend.repository.memory.api.UserRoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class RoomManagerService {

    private final RoomRepository roomRepository;
    private final UserRoomRepository userRepository;

    public Room createRoom(String title, int maxPlayers, int timeLimit, long hostId, String hostNickname) { // String -> long
        long roomId = roomRepository.getNextRoomId();
        Room room = new Room(roomId, title, maxPlayers, timeLimit);
        Player host = new Player(hostId, hostNickname); // long 타입의 hostId 사용
        room.addPlayer(host);

        roomRepository.save(room);
        userRepository.mapUserToRoom(hostId, roomId);

        return room;
    }

    public Optional<Room> joinRoom(long roomId, long userId, String nickname) { // String -> long
        Optional<Room> roomOpt = roomRepository.findById(roomId);
        if (roomOpt.isEmpty()) {
            return Optional.empty();
        }

        Room room = roomOpt.get();
        if (room.getPlayers().size() >= room.getMaxPlayers()) {
            // TODO: 방이 가득 찼을 때를 위한 커스텀 예외를 던지는 것이 더 좋음
            return Optional.empty();
        }

        Player player = new Player(userId, nickname); // long 타입의 userId 사용
        room.addPlayer(player);
        userRepository.mapUserToRoom(userId, roomId);

        return Optional.of(room);
    }

    public void leaveRoom(long userId) { // String -> long
        Optional<Long> roomIdOpt = userRepository.findRoomByUserId(userId);
        if (roomIdOpt.isEmpty()) {
            return;
        }

        long roomId = roomIdOpt.get();
        Optional<Room> roomOpt = roomRepository.findById(roomId);
        if (roomOpt.isEmpty()) {
            // 데이터 불일치 상태. 유저는 방에 매핑되어 있으나 실제 방은 없음.
            // 이 경우 매핑을 제거해주는 것이 좋음.
            userRepository.removeUserMapping(userId);
            return;
        }

        Room room = roomOpt.get();
        room.removePlayer(userId);
        userRepository.removeUserMapping(userId);

        if (room.getPlayers().isEmpty()) {
            roomRepository.delete(roomId);
        }
    }

    public Optional<Room> findRoomById(long roomId) {
        return roomRepository.findById(roomId);
    }
}
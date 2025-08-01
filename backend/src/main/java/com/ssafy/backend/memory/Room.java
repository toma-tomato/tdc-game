package com.ssafy.backend.memory;

import com.ssafy.backend.memory.type.PlayerRole;
import com.ssafy.backend.memory.type.RoomState;
import lombok.Getter;
import lombok.Setter;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicLong;
import java.util.concurrent.atomic.AtomicReference;

@Getter
public class Room {
    // 기본 설정
    private final long roomId;
    private String title;
    private final int maxPlayers;
    private final int timeLimit;
    private final AtomicReference<RoomState> state = new AtomicReference<>(RoomState.WAITING); // WAITING, PLAYING, RESULT
    @Setter // todo; 추후 set함수로 수정
    private Problem selectedProblem; // 선택된 문제

    // 참가자 관리 - 동시성 컬렉션 사용
    private final CopyOnWriteArrayList<Long> playerOrder = new CopyOnWriteArrayList<>(); // 입장 순서
    private final ConcurrentHashMap<Long, Player> players = new ConcurrentHashMap<>(); // 플레이어 상세정보

    private final AtomicLong hostId = new AtomicLong(-1); // 현재 방장 - Atomic으로 안전한 업데이트

    // 게임 관리 - Atomic으로 안전한 업데이트
    private final AtomicReference<Game> currentGame = new AtomicReference<>();

    // 방장 변경 시 동기화를 위한 락 (최소한의 락 사용)
    private final Object hostTransferLock = new Object();

    public Room(long roomId, String title, int maxPlayers, int timeLimit) {
        // 입력 검증 추가
//        if (roomId <= 0) {
//            throw new IllegalArgumentException("Room ID must be positive");
//        }
//        if (title == null || title.trim().isEmpty()) {
//            throw new IllegalArgumentException("Room title cannot be null or empty");
//        }
//        if (maxPlayers <= 0 || maxPlayers > 100) { // 상식적인 최대값 설정
//            throw new IllegalArgumentException("Max players must be between 1 and 100");
//        }
//        if (timeLimit <= 0) {
//            throw new IllegalArgumentException("Time limit must be positive");
//        }
        this.roomId = roomId;
        this.title = title;
        this.maxPlayers = maxPlayers;
        this.timeLimit = timeLimit;
    }

    /**
     * 원자적 상태 변경 - 게임 시작시 동시성 제어용
     */
    public boolean compareAndSetState(RoomState expected, RoomState update) {
        return state.compareAndSet(expected, update);
    }

    /**
     * 상태 조회
     */
    public RoomState getState() {
        return state.get();
    }

    /**
     * 상태 설정 (일반적인 경우)
     */
    public void setState(RoomState newState) {
        state.set(newState);
    }

    public void setHostId(long newHostId) {
        hostId.set(newHostId);
    }

    public long getHostId() {
        return hostId.get();
    }


    // Getters - 방어적 복사로 불변성 보장
    public List<Long> getPlayerOrder() {
        return new ArrayList<>(playerOrder);
    }

    // 사용자 정보 맵 복사
    public Map<Long, Player> getPlayers() {
        return new HashMap<>(players);
    }

    public Game getCurrentGame() {
        return currentGame.get();
    }

    // Setters with proper visibility -> TODO 유효값 검증
    public void setTitle(String title) {
        this.title = title;
    }

    public void setCurrentGame(Game game) {
        currentGame.set(game);
    }

    /**
     * 플레이어 추가 - 원자적 연산으로 race condition 방지
     */
    public boolean addPlayer(Player player) {
        // todo 유효성 검증
//        if (player == null) {
//            throw new IllegalArgumentException("Player cannot be null");
//        }
        long userId = player.getUserId();
        AtomicBoolean success = new AtomicBoolean(false);
        AtomicBoolean isFirstPlayer = new AtomicBoolean(false);

        players.compute(userId, (key, existing) -> {
            // 이미 존재하거나 정원 초과
            if (existing != null || players.size() >= maxPlayers) {
                return existing;
            }

            // 첫 번째 플레이어인지 체크 (compute 내에서 안전하게)
            if (players.isEmpty()) {
                isFirstPlayer.set(true);
                player.setRole(PlayerRole.HOST);
            } else {
                player.setRole(PlayerRole.PARTICIPANT);
            }

            success.set(true);
            return player;
        });

        // 성공적으로 추가된 경우에만 후처리
        if (success.get()) {
            playerOrder.add(userId);

            // 첫 번째 플레이어면 방장으로 설정
            if (isFirstPlayer.get()) {
                hostId.set(userId);
            }
        }

        return success.get();
    }

    /**
     * 플레이어 제거 - 방장 이양 로직 포함
     */
    public boolean removePlayer(long userId) {
        Player removedPlayer = players.remove(userId);
        if (removedPlayer == null) {
            return false;
        }

        playerOrder.remove(Long.valueOf(userId));

        // 방장이 나간 경우 안전하게 방장 이양
        if (userId == hostId.get()) {
            transferHostSafely();
        }

        return true;
    }

    /**
     * 안전한 방장 이양 - 동기화로 race condition 방지
     */
    private void transferHostSafely() {
        synchronized (hostTransferLock) {
            // 현재 플레이어 순서의 스냅샷 생성
            List<Long> currentPlayerOrder = new ArrayList<>(playerOrder);

            if (currentPlayerOrder.isEmpty()) {
                hostId.set(-1); // 방이 비었음
                return;
            }

            // 새 방장 찾기 (playerOrder에 있고 players에도 있는 첫 번째 플레이어)
            for (Long candidateId : currentPlayerOrder) {
                Player candidate = players.get(candidateId);
                if (candidate != null) {
                    hostId.set(candidateId);
                    candidate.setRole(PlayerRole.HOST);

                    // 다른 모든 플레이어를 참가자로 변경
                    players.values().stream()
                            .filter(Objects::nonNull)  // null 체크 추가
                            .filter(p -> p.getUserId() != candidateId)
                            .forEach(p -> p.setRole(PlayerRole.PARTICIPANT));
                    break;
                }
            }
        }
    }

    /**
     * 특정 플레이어를 방장으로 지정
     */
    public boolean promoteToHost(long userId) {
        synchronized (hostTransferLock) {
            Player targetPlayer = players.get(userId);
            if (targetPlayer == null) {
                return false;
            }

            long currentHostId = hostId.get();
            if (currentHostId == userId) {
                return true; // 이미 방장
            }

            // 기존 방장을 참가자로 변경
            Player currentHost = players.get(currentHostId);
            if (currentHost != null) {
                currentHost.setRole(PlayerRole.PARTICIPANT);
            }

            // 새 방장 설정
            targetPlayer.setRole(PlayerRole.HOST);
            hostId.set(userId);
            return true;
        }
    }

    // 추가 유틸리티 메서드들
    public int getCurrentPlayerCount() {
        return players.size();
    }

    public boolean isEmpty() {
        return players.isEmpty();
    }

    public boolean hasPlayer(long userId) {
        return players.containsKey(userId);
    }

    // Map에 사용자 찾기
    public Optional<Player> getPlayer(long userId) {
        return Optional.ofNullable(players.get(userId));
    }

    /**
     * 방 상태 검증
     */
    public boolean isValidState() {
        long currentHostId = hostId.get();

        // 방이 비어있으면 방장도 없어야 함
        if (players.isEmpty()) {
            return currentHostId == -1;
        }

        // 방장이 실제로 방에 있는지 확인
        Player host = players.get(currentHostId);
        if (host == null || host.getRole() != PlayerRole.HOST) {
            return false;
        }

        // playerOrder와 players의 일관성 확인
        Set<Long> orderSet = new HashSet<>(playerOrder);
        Set<Long> playersSet = players.keySet();

        return orderSet.equals(playersSet);
    }

    /**
     * 방 정리 (게임 종료 후 호출)
     */
//    public void cleanup() {
//        currentGame.set(null);
//        if (state == RoomState.RESULT) {
//            setState(RoomState.WAITING);
//        }
//    }

    /**
     * 해시코드와 equals 구현 (roomId 기반)
     */
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Room room = (Room) obj;
        return roomId == room.roomId;
    }

    @Override
    public int hashCode() {
        return Objects.hash(roomId);
    }

    /**
     * 디버깅용 정보 출력
     */
    @Override
    public String toString() {
        return String.format("Room{id=%d, title='%s', players=%d/%d, host=%d, state=%s}",
                roomId, title, players.size(), maxPlayers, hostId.get(), state);
    }
}
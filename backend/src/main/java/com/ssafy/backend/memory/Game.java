package com.example.websocket.domain;

import lombok.Getter;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Queue;
import java.util.concurrent.ConcurrentLinkedQueue;

// 한 판 게임 데이터
@Getter
public class Game {
    // 게임 진행 정보
    private final List<Long> turnOrder; // 턴 순서 (랜덤)
    private Long currentQuestionerId; // 현재 질문자
    private int currentTurnIndex = 0; // 현재 턴 인덱스
    private Problem currentProblem; // 이번 게임 문제
    private int remainingQuestions; // 전체 남은 질문 수

    // 게임 데이터 (한 판 끝나면 모두 삭제)
    private final Queue<AnswerAttempt> answerQueue = new ConcurrentLinkedQueue<>(); // 정답 시도 대기열
    private final List<QnA> gameHistory = Collections.synchronizedList(new ArrayList<>()); // 질문-답변 기록 (시간 순 저장)

    // 타이머
    private long gameStartTime; // 게임 시작 시간
//    private long turnStartTime; // 현재 턴 시작 시간

    public Game(List<Long> playerIds, int totalQuestions) {
//        if (playerIds == null || playerIds.isEmpty()) {
//            throw new IllegalArgumentException("Player IDs cannot be null or empty");
//        }
//        if (totalQuestions <= 0) {
//            throw new IllegalArgumentException("Total questions must be positive");
//        }

        this.turnOrder = new ArrayList<>(playerIds);
        Collections.shuffle(this.turnOrder);
        this.remainingQuestions = totalQuestions;
        this.gameStartTime = System.currentTimeMillis();

        // 첫 번째 질문자 설정
        this.currentQuestionerId = turnOrder.get(0);
        this.currentTurnIndex = 0;
    }

    // 안전한 gameHistory getter - 방어적 복사
    public List<QnA> getGameHistory() {
        synchronized (gameHistory) {
            return new ArrayList<>(gameHistory);
        }
    }

    public QnA getLastQnA() {
        synchronized (gameHistory) {
            return gameHistory.isEmpty() ? null : gameHistory.get(gameHistory.size() - 1);
        }
    }

    // 안전한 QnA 추가
    public void addQnA(QnA qna) {
        gameHistory.add(qna); // Collections.synchronizedList의 add()는 이미 동기화됨
    }

    public int getGameHistorySize() {
        return gameHistory.size(); // Collections.synchronizedList의 size()는 이미 동기화됨
    }

    public boolean hasGameHistory() {
        return !gameHistory.isEmpty(); // isEmpty()도 이미 동기화됨
    }

    // 현재 턴 관리 메서드 추가
    public Long getNextQuestioner() {
        if (turnOrder.isEmpty()) return null;

        int nextIndex = (currentTurnIndex + 1) % turnOrder.size();
        return turnOrder.get(nextIndex);
    }

    public void advanceTurn() {
        if (turnOrder.isEmpty()) return;

        currentTurnIndex = (currentTurnIndex + 1) % turnOrder.size();
        currentQuestionerId = turnOrder.get(currentTurnIndex);
        remainingQuestions--;
    }

    // 특정 플레이어가 나갔을 때 턴 순서 조정
    public void removePlayerFromTurn(Long playerId) {
        int removedIndex = turnOrder.indexOf(playerId);
        if (removedIndex == -1) return;

        turnOrder.remove(playerId);

        if (turnOrder.isEmpty()) {
            currentQuestionerId = null;
            return;
        }

        // 현재 턴 인덱스 조정
        if (removedIndex <= currentTurnIndex && currentTurnIndex > 0) {
            currentTurnIndex--;
        }

        // 턴 순서 재조정
        currentTurnIndex = currentTurnIndex % turnOrder.size();
        currentQuestionerId = turnOrder.get(currentTurnIndex);
    }

    // 게임 상태 확인
    public boolean isFinished() {
        return remainingQuestions <= 0 || turnOrder.isEmpty();
    }

    // Getters and Setters
//    public void setTurnStartTime(long turnStartTime) { this.turnStartTime = turnStartTime; }

    public void addAnswerAttempt(AnswerAttempt attempt) {
        answerQueue.offer(attempt);
    }
}

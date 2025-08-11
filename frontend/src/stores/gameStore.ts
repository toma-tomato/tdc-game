// 게임방의 룸 상태 관리
import { AnswerStatus, type Interaction } from "@/types/game/game";
import type { GameStoreType } from "./types";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";

const useGameStore = create<GameStoreType>()(
  persist(
    (set, get) => ({
      // Initial State
      // 게임 정보
      roomId: 0,
      players: [],
      remainingQuestions: 0,
      totalQuestions: 0,

      currentPlayer: null,
      currentQuestion: null,
      PendingInteraction: [],
      gameHistory: [],
      currentTimer: 0,

      // 결과 정보
      endReason: "TIMEOUT",
      winnerId: 0,
      winnerName: "",
      submitted_answer: "",
      playTime: "",
      totalQuestionCount: 0,

      // 기타 정보
      nextInteractionId: 1, // Interaction 표시용
      resultOpen: false, // Modal Open 용
      lastTurnChange: Date.now(), // 턴 변경 감지용

      // 디버깅을 위한 함수
      debugState: () => {
        const state = get();
        console.log("현재 게임 스토어 상태:", state);
        return state;
      },

      gameStart: (
        roomId,
        playerList,
        remainingQuestions,
        totalQuestions,
        currentPlayer
      ) =>
        set(() => ({
          roomId,
          players: playerList,
          remainingQuestions,
          totalQuestions,
          currentPlayer,
          currentQuestion: null,
          gameHistory: [],
          submitted_answer: "",
          currentTimer: 0,
          nextInteractionId: 1,
          lastTurnChange: Date.now(),
        })),

      addInteraction: (type, playerId, content) =>
        set((state) => {
          const username =
            state.players.find((p) => p.id === playerId)?.name ?? "Unknown";
          return {
            currentQuestion: {
              id: playerId,
              username,
              type,
              content,
              status: AnswerStatus.PENDING,
            },
          };
        }),

      addHistory: (type, playerId, content, replyContent) =>
        set((state) => {
          if (!content.trim()) return {};

          const username =
            state.players.find((p) => p.id === playerId)?.name ?? "Unknown";
          const newInteraction: Interaction = {
            id: state.nextInteractionId,
            username,
            type,
            content,
            status: replyContent,
          };

          const isDuplicate = state.gameHistory.some(
            (h) =>
              h.type === type &&
              h.username === username &&
              h.content === content &&
              h.status === replyContent
          );

          if (isDuplicate) return state;
          return {
            currentQuestion: null,
            gameHistory: [...state.gameHistory, newInteraction],
            nextInteractionId: state.nextInteractionId + 1,
          };
        }),

      nextTurn: (targetUserId) =>
        set((state) => {
          console.log("nextTurn 호출됨:", {
            targetUserId,
            currentState: state,
          });
          
          const targetPlayer = state.players.find((p) => p.id === targetUserId);
          if (targetPlayer) {
            console.log(`턴 변경: ${targetPlayer.name} (ID: ${targetUserId})`);
            const newState = {
              currentPlayer: {
                id: targetUserId,
                name: targetPlayer.name,
                isHost: targetPlayer.isHost,
                status: targetPlayer.status,
              },
              currentTimer: 0, // 타이머 리셋
              // 강제 리렌더링을 위한 더미 값 (현재 시간)
              lastTurnChange: Date.now(),
            };
            console.log("nextTurn 새로운 상태:", newState);
            return newState;
          } else {
            console.warn(`유효하지 않은 플레이어 ID: ${targetUserId}`);
            // 유효하지 않은 경우 현재 상태 유지
            return {};
          }
        }),

      clearCurrentQuestion: () => {
        console.log("clearCurrentQuestion 호출됨");
        set({ currentQuestion: null });
      },

      syncTimer: (remainingTime) => set({ currentTimer: remainingTime }),

      setResultOpen: (open) => set(() => ({ resultOpen: open })),

      // 추가된 액션들
      updateRemainingQuestions: (remaining) => 
        set(() => ({ remainingQuestions: remaining })),

      updatePlayerAnswerAttempts: (playerId, attempts) =>
        set((state) => ({
          players: state.players.map((player) =>
            player.id === playerId
              ? { ...player, answerAttempts: attempts }
              : player
          ),
        })),

      gameOver: (
        endReason,
        userId,
        nickname,
        content,
        questionCnt,
        playTime
      ) => {
        // 🎯 게임 종료 추적 (핵심 게임 완주율 지표)
        track("game_ended", {
          end_reason: endReason.toLowerCase(), // "timeout", "correct_answer", etc.
          total_duration_seconds: playTime ? parseInt(playTime) : 0,
          total_questions_count: questionCnt,
          total_answer_attempts: 0, // 실제 답변 시도 횟수로 교체 필요
          winner_exists: !!userId,
          winner_id: userId,
          timestamp: getKoreanTimestamp(),
        });

        return set(() => ({
          endReason,
          winnerId: userId,
          winnerName: nickname,
          submitted_answer: content ?? "",
          playTime: playTime,
          totalQuestionCount: questionCnt,
          resultOpen: true,
        }));
      },

      clearGameData: () =>
        set(() => ({
          players: [],
          currentQuestion: null,
          gameHistory: [],
          currentTimer: 0,
          nextInteractionId: 1,
          resultOpen: false,
          lastTurnChange: Date.now(),
        })),
    }),
    {
      name: "game-storage",
      partialize: (state) => ({
        roomId: state.roomId,
        players: state.players,
        remainingQuestions: state.remainingQuestions,
        totalQuestions: state.totalQuestions,
        currentPlayer: state.currentPlayer,
        currentQuestion: state.currentQuestion, // currentQuestion도 저장에 포함

        // 결과 저장
        resultOpen: state.resultOpen,
        winnerId: state.winnerId,
        winnerName: state.winnerName,
        submitted_answer: state.submitted_answer,
        playTime: state.playTime,
        totalQuestionCount: state.totalQuestionCount,
      }),
    }
  )
);

export default useGameStore;

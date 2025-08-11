// 게임방의 룸 상태 관리
import type { ChatLog } from "@/types/chat";
import type { RoomStoreType } from "./types/room";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useRoomStore = create<RoomStoreType>()(
  persist(
    (set, get) => ({
      roomId: 0,
      gameState: "WAITING",
      numPlayers: 0,
      maxPlayers: 0,
      hostId: 0,
      players: [],
      chattings: [],
      nextChatlogId: 0,
      timeLimit: 0, // 분 기준
      roomEntryTime: null, // 방 입장 시간

      // 방 입장
      setRoom: (roomData) =>
        set(() => ({
          roomId: roomData.roomId,
          gameState: roomData.gameState,
          maxPlayers: roomData.maxPlayers,
          numPlayers: roomData.numPlayers,
          hostId: roomData.hostId,
          players: roomData.participants,
          timeLimit: roomData.timeLimit,
          roomEntryTime: Date.now(),
        })),

      // 방 퇴장
      resetRoom: () =>
        set(() => ({
          roomId: 0,
          gameState: "WAITING",
          maxPlayers: 0,
          numPlayers: 0,
          hostId: 0,
          players: [],
          chattings: [],
          nextChatlogId: 0,
          roomEntryTime: null,
        })),
        

      // 다른 플레이어 입장
      joinPlayer: (newPlayer, currentPlayers) =>
        set((state) => ({
          players: [...state.players, newPlayer],
          numPlayers: currentPlayers,
        })),

      // 다른 플레이어 퇴장
      leavePlayer: (targetUserId) =>
        set((state) => ({
          players: state.players.filter((player) => player.id !== targetUserId),
          numPlayers: state.numPlayers - 1,
        })),

      // 방장 넘기기를 통한 방장 변경
      updateHost: (oldHostId, newHostId) =>
        set((state) => ({
          players: state.players.map((player) => {
            if (player.id === oldHostId) {
              return { ...player, isHost: false, status: "WAITING" }; // 이전 Host → 참가자
            }
            if (player.id === newHostId) {
              return { ...player, isHost: true, status: "READY"}; // 새 Host → Host
            }
            return player;
          }),
          hostId: newHostId,
        })),

      updateSetting: (maxPlayers, timeLimit) =>
        set(() => ({
          maxPlayers,
          timeLimit,
        })),

      // 채팅 내역 추가
      addChatting: (username, content, timestamp) =>
        set((state) => {
          const prev = state.chattings[state.chattings.length - 1];

          // 직전 메시지와 user+content가 같으면 추가 안 함
          if (prev && prev.user === username && prev.content === content) {
            return state;
          }

          const newChatLog: ChatLog = {
            id: state.nextChatlogId,
            user: username,
            content,
            timestamp,
          };

          return {
            chattings: [...state.chattings, newChatLog].sort(
              (a, b) =>
                new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
            ),
            nextChatlogId: state.nextChatlogId + 1,
          };
        }),
      

      // 채팅 내역 초기화
      clearChattings: () =>
        set(() => ({
          chattings: [],
          nextChatlogId: 0,
        })),

      // 방장 퇴장을 통한 방장 변경
      newHost: (newHostId) =>
        set((state) => ({
          hostId: newHostId,
          players: state.players.map((player) =>
            player.id === newHostId
              ? {
                  ...player,
                  isHost: true,
                  status: "WAITING",
                }
              : player
          ),
        })),

      // 플레이어 준비 상태 변경
      updatePlayerStatus: (players) =>
        set((state) => {
          // 기존 참가자 순서를 유지하면서 상태만 업데이트
          const updatedPlayers = state.players.map((existingPlayer) => {
            const updatedPlayer = players.find(
              (p) => p.id === existingPlayer.id
            );
            return updatedPlayer
              ? { ...existingPlayer, status: updatedPlayer.status }
              : existingPlayer;
          });

          return { players: updatedPlayers };
        }),

      // 방 게임 진행 상태 변경
      updateRoomStatus: (gameState) => set(() => ({ gameState })),

      // 모든 참가자가 준비 상태인지 확인
      areAllPlayersReady: () => {
        const state = get();
        return state.players.every((player) => player.status === "READY");
      },

      // 방 내부 인원이 2명 이상인지 확인
      isNotAlone: () => {
        const state = get();
        return state.players.length >= 2;
      },

      // 방 체류 시간 계산
      getRoomStayDuration: () => {
        const state = get();
        if (!state.roomEntryTime) return 0;
        return Math.floor((Date.now() - state.roomEntryTime) / 1000);
      },
    }),
    {
      name: "room-storage", // localStorage key
      partialize: (state) => ({
        // 저장할 필드만 선택
        roomId: state.roomId,
        gameState: state.gameState,
        maxPlayers: state.maxPlayers,
        numPlayers: state.numPlayers,
        players: state.players,
        hostId: state.hostId,
        timeLimit: state.timeLimit,
        roomEntryTime: state.roomEntryTime,
        // 채팅은 기록 보존 X
      }),
    }
  )
);

export default useRoomStore;

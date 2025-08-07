// 게임방의 룸 상태 관리
// import { mockDataPlayerList } from "@/mockdata";
import type { ChatLog } from "@/types/chat";
import type { RoomStoreType } from "./types/room";
import { create } from "zustand";

const useRoomStore = create<RoomStoreType>()((set) => ({
  roomId: 0,
  gameState: "WAITING",
  numPlayers: 0,
  maxPlayers: 0,
  hostId: -1,
  players: [],
  chattings: [],
  nextChatlogId: 0,
  timeLimit: 0, // 분 기준

  setRoom: (roomData) =>
    set(() => ({
      roomId: roomData.roomId,
      gameState: roomData.gameState,
      maxPlayers: roomData.maxPlayers,
      numPlayers: roomData.numPlayers,
      hostId: roomData.hostId,
      players: roomData.participants,
      timeLimit: roomData.timeLimit,
    })),

  resetRoom: () =>
    set(() => ({
      roomId: -1,
      gameState: "WAITING",
      maxPlayers: 0,
      numPlayers: 0,
      hostId: -1,
      players: [],
      chattings: [],
      nextChatlogId: 0,
    })),

  joinPlayer: (newPlayer, currentPlayers) =>
    set((state) => ({
      players: [...state.players, newPlayer],
      numPlayers: currentPlayers,
    })),

  addChatting: (username, content, timestamp) =>
    set((state) => {
      const isDuplicate = state.chattings.some(
        (c) =>
          c.user === username &&
          c.content === content &&
          c.timestamp === timestamp
      );
      if (isDuplicate) return state;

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

  setHost: (newHostId) =>
    set((state) => ({
      players: state.players.map((player) => ({
        ...player,
        isHost: player.id === newHostId,
      })),
      hostId: newHostId,
    })),

  toggleReady: (userId) =>
    set((state) => ({
      players: state.players.map((player) =>
        player.id === userId
          ? {
              ...player,
              status: player.status === "STANDBY" ? "READY" : "STANDBY",
            }
          : player
      ),
    })),

  setStatus: () =>
    set((state) => ({
      gameState: state.gameState === "WAITING" ? "IN_GAME" : "WAITING",
      players: state.players.map((player) => ({
        ...player,
        status: player.status !== "PLAYING" ? "PLAYING" : "STANDBY",
      })),
    })),
}));

export default useRoomStore;

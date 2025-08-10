import type { ChatLog } from "@/types/chat";
import type { RoomDetailResponse } from "@/types/room/roomDetail";
import type { User } from "@/types/user";

export interface RoomStoreType {
  roomId: number;
  gameState: "WAITING" | "PLAYING";
  numPlayers: number;
  maxPlayers: number;
  hostId: number;
  players: User[];
  chattings: ChatLog[];
  nextChatlogId: number;
  timeLimit: number;

  setRoom: (roomData: RoomDetailResponse) => void;
  resetRoom: () => void;
  joinPlayer: (newPlayer: User, currentPlayers: number) => void;
  leavePlayer: (targetUserId: number) => void;
  updateHost: (oldHostId: number, newHostId: number) => void;
  updateSetting: (maxPlayers: number, timeLimit: number) => void;
  addChatting: (username: string, content: string, timestamp: string) => void;
  changeHost: (room: { roomId: number; hostId: number; players: User[] }) => void;
  updatePlayerStatus: (players: User[]) => void;
  updateRoomStatus: (gameState: "WAITING" | "PLAYING") => void;

  // 참가자 준비 상태 체크 함수
  areAllPlayersReady: () => boolean;
}

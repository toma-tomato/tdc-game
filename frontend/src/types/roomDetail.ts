import type { User } from "./user";

export type RoomDetail = {
  id: number;
  players: User[];
  gameState: "waiting" | "in_game";
}
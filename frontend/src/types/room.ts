import type { User } from "./user";

export interface Room {
  id: string;
  players: User[];
  gameState: "waiting" | "in_game" | "ended";
}
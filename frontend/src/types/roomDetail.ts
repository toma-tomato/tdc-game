import type { SelectedProblem } from "./problem";
import type { User } from "./user";

export interface RoomDetailResponse {
  roomId: number;
  title: string;
  gameState: "waiting" | "in_game";
  maxPlayers: number;
  hostId: number;
  problemInfo: SelectedProblem;
  participants: User[];
}
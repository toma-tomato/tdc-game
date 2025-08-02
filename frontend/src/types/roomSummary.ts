export type RoomSummary = {
  id: number;
  title: string;
  currentPlayers: number;
  maxPlayers: number;
  gameState: "waiting" | "in_game";
  problemType: "existing" | "custom";
  genres: string[]; // 1~3개
  difficulty: "easy" | "normal" | "hard";
  timeLimit: number;
  hostName: string;
}

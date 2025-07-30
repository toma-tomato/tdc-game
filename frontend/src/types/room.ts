export type Room = {
  id: number;
  title: string;
  currentPlayers: number;
  maxPlayers: number;
  status: "waiting" | "playing";
  problemType: "existing" | "custom";
  genres: string[]; // 1~3개
  difficulty: "easy" | "normal" | "hard";
  timeLimit: number;
  hostName: string;
}
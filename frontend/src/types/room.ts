export interface Room {
  id: number
  title: string
  currentPlayers: number
  maxPlayers: number
  status: "waiting" | "playing"
  problemType: "existing" | "custom"
  tags: string[]; // 최소 1개 ~ 최대 3개 들어갈 예정
  difficulty: "easy" | "normal" | "hard";
  timeLimit: number
  hostName: string
}
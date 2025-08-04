export type Problem = {
  problemId: number;
  title: string;
  content: string;
  answer: string;
  difficulty: 'easy' | 'normal' | 'hard';
  genres: string[]; // 1~3개
  createdBy: string;
  likes: number;    // 좋아요 수
  problemType: "existing" | "custom"; // 추후 AI 추가 예정
}
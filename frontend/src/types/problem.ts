export type Problem = {
  problemId: number;
  title: string;
  content: string;
  answer: string;
  difficulty: 'easy' | 'normal' | 'hard';
  genres: string[]; // 1~3개
  createdBy: string;
  likes: number;    // 좋아요 수
  source: string;    // 기존/창작/AI 로 분리 예정
}

export type ProblemBrief = {
  problemId: number;
  title: string;
  genres: string[]; // 1~3개
  source: string;    // 기존/창작/AI 로 분리 예정
}
import type { Problem } from "@/types/problem";
import { create } from "zustand";

interface problemStoreType {
  problemId: number;
  title: string;
  content: string;
  answer: string;
  difficulty: "easy" | "normal" | "hard";
  genres: string[]; // 1~3개
  createdBy: string;
  likes: number; // 좋아요 수
  problemType: "existing" | "custom"; // 추후 AI 추가 예정
  joinAsHost: (problem: Problem) => void;
  joinAsPlayer: (problem: Problem) => void;
  resetProblem: () => void;
}

const useProblemStore = create<problemStoreType>()((set) => ({
  problemId: -1,
  title: "",
  content: "",
  answer: "",
  difficulty: "easy",
  genres: [], // 1~3개
  createdBy: "",
  likes: 0, // 좋아요 수
  problemType: "existing", // 추후 AI 추가 예정

  // 문제 정보 설정 (방장)
  joinAsHost: (problem: Problem) =>
    set(() => ({
      problemId: problem.problemId,
      title: problem.title,
      content: problem.content,
      answer: problem.answer,
      difficulty: problem.difficulty,
      genres: problem.genres, // 1~3개
      createdBy: problem.createdBy,
      likes: problem.likes, // 좋아요 수
      problemType: problem.problemType, // 추후 AI 추가 예정
    })),

  // 문제 정보 설정 (방장)
  joinAsPlayer: (problem: Problem) =>
    set(() => ({
      problemId: problem.problemId,
      title: problem.title,
      content: problem.content,
      difficulty: problem.difficulty,
      genres: problem.genres, // 1~3개
      createdBy: problem.createdBy,
      likes: problem.likes, // 좋아요 수
      problemType: problem.problemType, // 추후 AI 추가 예정
    })),

  // 문제 정보 초기화
  resetProblem: () =>
    set(() => ({
      problemId: -1,
      title: "",
      content: "",
      answer: "",
      difficulty: "easy",
      genres: [], // 1~3개
      createdBy: "",
      likes: 0, // 좋아요 수
      problemType: "existing", // 추후 AI 추가 예정
    })),
}));

export default useProblemStore;

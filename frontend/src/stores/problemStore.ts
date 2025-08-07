import type { Problem } from "@/types/problem/problem";
import type { ProblemStoreType } from "./types";
import { create } from "zustand";
import { devtools } from "zustand/middleware"

const useProblemStore = create<ProblemStoreType>()(devtools((set) => ({
  problemId: -1,
  title: "",
  content: "",
  answer: "",
  difficulty: "NORMAL",
  genres: [], // 1~3개
  createdBy: "",
  problemType: "EXISTING",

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
      problemType: problem.problemType, // 추후 AI 추가 예정
    })),

  // 문제 정보 초기화
  resetProblem: () =>
    set(() => ({
      problemId: -1,
      title: "",
      content: "",
      answer: "",
      difficulty: "NORMAL",
      genres: [], // 1~3개
      createdBy: "",
      problemType: "EXISTING",
    })),
})))

export default useProblemStore;

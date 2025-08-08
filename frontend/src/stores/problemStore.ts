import type { SelectedProblem } from "@/types/problem/problem";
import type { ProblemStoreType } from "./types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

function applyProblem(problem: SelectedProblem, isHost: boolean) {
  return {
    problemId: problem.problemId,
    title: problem.title,
    content: problem.content,
    answer: isHost ? problem.answer : "",
    difficulty: problem.difficulty,
    genres: problem.genres,
    createdBy: problem.createdBy,
    problemType: problem.problemType,
  };
}

const useProblemStore = create<ProblemStoreType>()(
  persist(
    (set) => ({
      problemId: "",
      title: "",
      content: "",
      answer: "",
      difficulty: "NORMAL",
      genres: [],
      createdBy: "",
      problemType: "ORIGINAL",

      joinAsHost: (problem) => set(() => applyProblem(problem, true)),
      joinAsPlayer: (problem) => set(() => applyProblem(problem, false)),

      resetProblem: () =>
        set(() => ({
          problemId: "",
          title: "",
          content: "",
          answer: "",
          difficulty: "NORMAL",
          genres: [],
          createdBy: "",
          problemType: "ORIGINAL",
        })),

      endGame: (problem) => set(() => applyProblem(problem, true)),
    }),
    {
      name: "problem-storage",
      partialize: (state) => ({
        problemId: state.problemId,
        title: state.title,
        content: state.content,
        answer: state.answer,
        difficulty: state.difficulty,
        genres: state.genres,
        createdBy: state.createdBy,
        problemType: state.problemType,
        // 답안은 이미 host를 통한 처리 작업 끝
      }),
    }
  )
);

export default useProblemStore;

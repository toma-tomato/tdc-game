import { apiClient } from "@/services/api/apiClient";
import { ApiError } from "@/types/api/response";

export interface QuestionHistory {
  userQuestion: string;
  response: string;
  comment: string;
}

export interface GuessHistory {
  userAnswer: string;
  score: number;
  isCorrect: boolean;
  message: string;
  comment: string;
}

// Today 문제 응답 타입
export interface AnswerCheckResponse {
  problem: {
    problemId: number;
    title: string;
    content: string;
    answer: string | null;
    genres: string[];
    createdAt: string;
  };
  questionHistory: QuestionHistory[];
  guessHistory: GuessHistory[];
  questionCount: number;
  guessCount: number;
}

/**
 * 오늘 문제 API 호출
 * GET /api/ai/problem/today
 *
 * @returns 회원가입 결과 (사용자 정보 + 액세스 토큰)
 */
export const answerCheck = async (): Promise<AnswerCheckResponse> => {
  try {
    // apiClient.post()는 헤더를 반환하지 않으므로 axios 인스턴스에 직접 접근
    const axiosInstance = (apiClient as any).instance;
    const response = await axiosInstance.get("/api/ai/problem/today");

    return response.data;
  } catch (error: unknown) {
    console.error("❌ 오늘의 문제를 불러오는 데 실패하였습니다.", error);
    throw error as ApiError;
  }
};

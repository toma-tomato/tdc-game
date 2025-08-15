import { apiClient } from '@/services/api/apiClient';
import { ApiError } from '@/types/api/response';

// AI 정답 제출 요청 타입
export interface AnswerCheckRequest {
  socialId: string;
  nickname: string;
}

// AI 정답 제출 응답 타입
export interface AnswerCheckResponse {
  // userId: number;
  // socialId: string;
  // provider: "GOOGLE";
  // nickname: string;
  // createdAt: string;
  // totalGames: number;
  // wins: number;
  // deleted: boolean;
  // role: "USER" | "ADMIN";
}

/**
 * 회원가입 API 응답 (헤더의 토큰 포함)
 */
export interface SignupResult {
  user: AnswerCheckResponse;
  accessToken: string;
}

/**
 * 회원가입 API 호출
 * POST /api/auth/nickname
 * 
 * @param request - 회원가입 요청 데이터 (socialId, nickname)
 * @returns 회원가입 결과 (사용자 정보 + 액세스 토큰)
 */
export const answerCheck = async (request: AnswerCheckRequest): Promise<SignupResult> => {
  try {
    // apiClient.post()는 헤더를 반환하지 않으므로 axios 인스턴스에 직접 접근
    const axiosInstance = (apiClient as any).instance;
    const response = await axiosInstance.post('/auth/nickname', request);
  
    
    // 응답 헤더에서 accessToken 추출
    const accessToken = response.headers['authorization'] || response.headers['Authorization'];
    
    return {
      user: response.data.data,
      accessToken: accessToken?.replace('Bearer ', '') || ''
    };
    
  } catch (error: unknown) {
    console.error('❌ 회원가입 실패:', error);
    throw error as ApiError;
  }
};
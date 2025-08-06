
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { apiClient } from '@/services/api/apiClient';
import type { User, LoginRequest, LoginResponse } from '@/types/auth';

interface AuthState {
  // 상태
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // 액션
  login: (loginData: LoginRequest) => Promise<{ success: boolean; isNewUser?: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<boolean>;
  clearError: () => void;
  setLoading: (loading: boolean) => void;
  updateUser: (userData: Partial<User>) => void;
  
  // 유틸리티
  initialize: () => Promise<void>;
  isTokenExpired: () => boolean;
}

// JWT 토큰 디코딩 (간단한 페이로드 추출)
function decodeJWT(token: string): any {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

// 토큰 만료 확인
function isTokenExpired(token: string): boolean {
  const decoded = decodeJWT(token);
  if (!decoded || !decoded.exp) return true;
  
  const currentTime = Math.floor(Date.now() / 1000);
  return decoded.exp < currentTime;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // 초기 상태
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // 로그인
      login: async (loginData: LoginRequest) => {
        set({ isLoading: true, error: null });
        
        try {
          // API 호출 (토큰이 필요없는 공개 API이므로 별도 처리 필요)
          const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://70.12.247.130:8080'}/api/auth/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            credentials: 'include', // 쿠키 포함
            body: JSON.stringify(loginData),
          });

          const data = await response.json();

          if (!response.ok) {
            // 401 에러면 신규 유저
            if (response.status === 401 && data.errorCode === 'USER_NOT_FOUND') {
              set({ isLoading: false });
              return { success: false, isNewUser: true };
            }
            
            throw new Error(data.message || '로그인 중 오류가 발생했습니다.');
          }

          const userData: LoginResponse = data.data;
          
          // JWT 토큰 추출 (응답에서 받거나 쿠키에서 추출)
          // 실제로는 서버에서 어떻게 access token을 전달하는지에 따라 다름
          // 여기서는 응답 헤더나 쿠키에서 받는다고 가정
          const accessToken = response.headers.get('Authorization')?.replace('Bearer ', '') || 
                             document.cookie.split('; ').find(row => row.startsWith('access_token='))?.split('=')[1] ||
                             ''; // 실제 구현에 맞게 수정 필요

          set({
            user: userData,
            accessToken,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return { success: true };

        } catch (error) {
          const message = error instanceof Error ? error.message : '로그인 중 오류가 발생했습니다.';
          set({ 
            isLoading: false, 
            error: message,
            isAuthenticated: false,
            user: null,
            accessToken: null,
          });
          return { success: false, error: message };
        }
      },

      // 로그아웃
      logout: async () => {
        set({ isLoading: true });
        
        try {
          // 로그아웃 API 호출 (있다면)
          await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://70.12.247.130:8080'}/api/auth/logout`, {
            method: 'POST',
            credentials: 'include',
          });
        } catch (error) {
          console.warn('로그아웃 API 호출 실패:', error);
        }

        // 로컬 상태 초기화
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });

        // 로컬스토리지 정리
        localStorage.removeItem('auth-storage');
      },

      // 토큰 갱신
      refreshToken: async () => {
        try {
          const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://70.12.247.130:8080'}/api/auth/refresh`, {
            method: 'POST',
            credentials: 'include', // refresh token이 쿠키에 있음
          });

          if (!response.ok) {
            // refresh 실패시 로그아웃 처리
            get().logout();
            return false;
          }

          // 새로운 access token 추출 (쿠키 또는 응답에서)
          const newAccessToken = response.headers.get('Authorization')?.replace('Bearer ', '') || 
                                document.cookie.split('; ').find(row => row.startsWith('access_token='))?.split('=')[1] ||
                                '';

          if (newAccessToken) {
            set({ accessToken: newAccessToken });
            return true;
          }

          return false;

        } catch (error) {
          console.error('토큰 갱신 실패:', error);
          get().logout();
          return false;
        }
      },

      // 에러 초기화
      clearError: () => set({ error: null }),

      // 로딩 상태 설정
      setLoading: (loading: boolean) => set({ isLoading: loading }),

      // 사용자 정보 업데이트
      updateUser: (userData: Partial<User>) => set((state) => ({
        user: state.user ? { ...state.user, ...userData } : null,
      })),

      // 앱 초기화 (앱 시작시 호출)
      initialize: async () => {
        const { accessToken } = get();
        
        if (!accessToken) {
          return;
        }

        // 토큰 만료 확인
        if (isTokenExpired(accessToken)) {
          // 토큰 갱신 시도
          const refreshSuccess = await get().refreshToken();
          if (!refreshSuccess) {
            return; // 갱신 실패시 로그아웃 처리됨
          }
        }

        // 사용자 정보가 없다면 다시 가져오기 (필요시)
        if (!get().user) {
          // 사용자 정보 API 호출
          try {
            const userInfo = await apiClient.get<User>('/users/me');
            set({ user: userInfo, isAuthenticated: true });
          } catch (error) {
            console.error('사용자 정보 조회 실패:', error);
            get().logout();
          }
        } else {
          set({ isAuthenticated: true });
        }
      },

      // 토큰 만료 확인
      isTokenExpired: () => {
        const { accessToken } = get();
        return !accessToken || isTokenExpired(accessToken);
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      // 민감하지 않은 정보만 저장
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken, // 보안상 sessionStorage 사용 고려
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

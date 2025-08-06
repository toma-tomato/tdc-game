import axios, { type AxiosInstance, type AxiosResponse, type AxiosError } from 'axios';
import {
  ApiError,
  type ApiSuccessResponse,
} from '@/types/api/response';
import { useAuthStore } from '@/stores/authStore';

/**
 * API 클라이언트 클래스
 *
 * 애플리케이션의 모든 HTTP 요청을 처리하는 중앙화된 API 클라이언트입니다.
 * Axios를 기반으로 하며 인증, 에러 처리, 응답 변환, 자동 토큰 갱신을 처리합니다.
 */
class ApiClient {
  private instance: AxiosInstance;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
  }> = [];

  /**
   * API 클라이언트 생성자
   *
   * @param baseURL - API의 기본 URL (기본값: 환경변수 또는 localhost)
   */
  constructor(baseURL = import.meta.env.VITE_API_BASE_URL) {
    const finalBaseURL = baseURL || 'http://localhost:8080'; // 프로젝트 기본 URL
    console.log('API Client initialized with baseURL:', `${finalBaseURL}/api`);
    
    this.instance = axios.create({
      baseURL: `${finalBaseURL}/api`,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true, // 쿠키 포함 (refresh token용)
    });

    this.setupInterceptors();
  }

  /**
   * 실패한 요청들을 큐에서 처리
   */
  private processQueue(error: any, token: string | null = null) {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve(token!);
      }
    });
    
    this.failedQueue = [];
  }

  /**
   * Refresh Token을 사용하여 Access Token 갱신
   */
  private async refreshToken(): Promise<string | null> {
    try {
      const response = await axios.post(
        `${this.instance.defaults.baseURL?.replace('/api', '')}/api/auth/refresh`,
        {},
        {
          withCredentials: true, // refresh token이 쿠키에 있음
          timeout: 10000,
        }
      );

      if (response.status === 200) {
        // 서버에서 새로운 access token을 어떻게 전달하는지에 따라 수정 필요
        // 1. 응답 헤더에서
        const newToken = response.headers['authorization']?.replace('Bearer ', '');


        if (newToken) {
          // AuthStore 업데이트
          useAuthStore.getState().accessToken = newToken;
          return newToken;
        }
      }

      return null;

    } catch (error) {
      console.error('Token refresh failed:', error);
      
      // Refresh 실패시 로그아웃 처리
      useAuthStore.getState().logout();
      return null;
    }
  }

  /**
   * Axios 인터셉터 설정
   */
  private setupInterceptors() {
    // Request interceptor
    this.instance.interceptors.request.use(
      config => {
        try {
          let accessToken = null;
          try {
            const state = useAuthStore.getState();
            accessToken = state.accessToken;
          } catch (storeError) {
            console.warn('Failed to get token from store, trying localStorage:', storeError);
            // fallback: localStorage에서 직접 가져오기
            const authStorage = localStorage.getItem('auth-storage');
            if (authStorage) {
              const parsed = JSON.parse(authStorage);
              accessToken = parsed.state?.accessToken;
            }
          }
          
          if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
          }
        } catch (error) {
          console.error('Error getting access token:', error);
        }
        return config;
      },
      error => Promise.reject(error),
    );

    // Response interceptor with refresh logic
    this.instance.interceptors.response.use(
      (response: AxiosResponse<ApiSuccessResponse<any>>) => {
        return response;
      },
      async (error: AxiosError) => {
        const originalRequest = error.config as any;

        // 401 에러이고 아직 재시도하지 않은 경우
        if (error.response?.status === 401 && !originalRequest._retry) {
          
          // 이미 refresh 중인 경우 큐에 추가
          if (this.isRefreshing) {
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            }).then(token => {
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return this.instance(originalRequest);
            }).catch(err => {
              return Promise.reject(err);
            });
          }

          // 로그인/회원가입 API는 refresh 시도 안함
          if (originalRequest.url?.includes('/auth/login') || 
              originalRequest.url?.includes('/auth/nickname')) {
            return Promise.reject(new ApiError(error));
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            const newToken = await this.refreshToken();
            
            if (newToken) {
              console.log('Token refreshed successfully');
              
              // 큐에 있던 요청들 처리
              this.processQueue(null, newToken);
              
              // 원래 요청 재시도
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return this.instance(originalRequest);
              
            } else {
              // Refresh 실패
              console.log('Token refresh failed, logging out');
              this.processQueue(new ApiError(error), null);
              return Promise.reject(new ApiError(error));
            }

          } catch (refreshError) {
            console.error('Refresh token error:', refreshError);
            this.processQueue(refreshError, null);
            return Promise.reject(new ApiError(error));
            
          } finally {
            this.isRefreshing = false;
          }
        }

        // 다른 에러들 처리
        if (error.isAxiosError) {
          throw new ApiError(error);
        }
        throw error;
      },
    );
  }

  /**
   * GET 요청 수행
   */
  async get<T>(url: string, params?: object): Promise<T> {
    const response = await this.instance.get<ApiSuccessResponse<T>>(url, { params });
    return response.data.data;
  }

  /**
   * POST 요청 수행
   */
  async post<T>(url: string, data?: object): Promise<T> {
    const response = await this.instance.post<ApiSuccessResponse<T>>(url, data);
    return response.data.data;
  }

  /**
   * PUT 요청 수행
   */
  async put<T>(url: string, data?: object): Promise<T> {
    const response = await this.instance.put<ApiSuccessResponse<T>>(url, data);
    return response.data.data;
  }

  /**
   * DELETE 요청 수행
   */
  async delete<T>(url: string): Promise<T> {
    const response = await this.instance.delete<ApiSuccessResponse<T>>(url);
    return response.data.data;
  }


}

/**
 * 전역 API 클라이언트 인스턴스
 */
export const apiClient = new ApiClient();

// AuthStore에 추가해야 할 메서드
// stores/authStore.ts에 다음 메서드 추가 필요:
/*
setAccessToken: (token: string) => set({ accessToken: token }),
*/
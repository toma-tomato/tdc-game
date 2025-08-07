export interface User {
    userId: number;
    socialId: string;
    provider: 'GOOGLE';
    nickname: string;
    createdAt: string;
    totalGames: number;
    wins: number;
    deleted: boolean;
    role: 'USER' | 'ADMIN';
  }
  
  export interface LoginRequest {
    provider: 'google';
    socialId: string;
  }
  
  export interface LoginResponse {
    userId: number;
    socialId: string;
    provider: 'GOOGLE';
    nickname: string;
    createdAt: string;
    totalGames: number;
    wins: number;
    deleted: boolean;
    role: 'USER' | 'ADMIN';
  }
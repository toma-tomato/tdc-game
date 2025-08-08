import { create } from "zustand";

interface UserStoreType {
  userId: number;
  userName: string;
  setUserFromStorage: () => void;
  setUser: (id: number, name: string) => void;
}

const useUserStore = create<UserStoreType>()((set) => ({
  userId: -1,
  userName: "",

  setUser: (id, name) => set({ userId: id, userName: name }),

  setUserFromStorage: () =>
    set((state) => {
      try {
        const jsonData = localStorage.getItem("auth-storage");
        if (!jsonData) return state;

        const userData = JSON.parse(jsonData).state.user;
        console.log("userData", userData);
        
        // userData가 null이거나 필요한 필드가 없는 경우 기본값 반환
        if (!userData || !userData.userId || !userData.nickname) {
          return state;
        }
        
        return {
          userId: userData.userId,
          userName: userData.nickname,
        };
      } catch (e) {
        console.error("유저 정보 파싱 실패:", e);
        return state;
      }
    }),
}));

export default useUserStore;

// 로그인 시 저장할 상태 정보
import type { User } from "@/types/user";
import { create } from "zustand";

interface userStoreType {
  user: User | null;
}

const usePlayerStore = create<userStoreType>()((set) => ({
  user: null,
}));

export default usePlayerStore;
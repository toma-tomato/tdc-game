// 로그인 시 저장할 상태 정보
import { create } from "zustand";
import { combine } from "zustand/middleware";

const usePlayerState = create(
  combine({}, (set) => ({

  })),
);

export default usePlayerState;
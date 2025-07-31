// 게임방의 룸 상태 관리
import { create } from "zustand";
import { combine } from "zustand/middleware";

const useRoomState = create(
  combine({}, (set) => ({

  })),
);

export default useRoomState;
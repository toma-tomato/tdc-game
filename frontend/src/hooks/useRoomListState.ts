// 대기방의 방 정보 리스트 상태 관리
import { create } from "zustand";
import { combine } from "zustand/middleware";

const useRoomListState = create(
  combine({}, (set) => ({

  })),
);

export default useRoomListState;
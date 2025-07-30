// 게임방 내 채팅 및 History 로그 상태 관리
import { create } from "zustand";
import { combine } from "zustand/middleware";

const useRoomSocket = create(
  combine({}, (set) => ({

  })),
)

export default useRoomSocket;
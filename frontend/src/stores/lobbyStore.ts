import type { RoomSummary } from "@/types/room/roomSummary";
import { create } from "zustand";

interface UserStoreType {
  roomList: RoomSummary[];

  getRoomList: (rooms: RoomSummary[]) => void;
  changeNum: (targetRoomId: number, nowCurrentPlayers: number) => void;
  deleteRoom: (deletedRoomId: number) => void;
}

const useUserStore = create<UserStoreType>()((set) => ({
  roomList: [],

  getRoomList: (rooms) => set(() => ({ roomList: rooms })),
  
  changeNum: (targetRoomId, nowCurrentPlayers) =>
    set((state) => ({
      roomList: state.roomList.map((room) =>
        room.roomId === targetRoomId
          ? { ...room, currentPlayers: nowCurrentPlayers }
          : room
      ),
    })),
    
  deleteRoom: (deletedRoomId) =>
    set((state) => ({
      roomList: state.roomList.filter((room) => room.roomId !== deletedRoomId),
    })),
}));

export default useUserStore;

import type { RoomSummary } from "@/types/room/roomSummary";
import { create } from "zustand";

interface LobbyStoreType {
  roomList: RoomSummary[];
  isLoading: boolean;
  isRefreshing: boolean;
  lastUpdated: Date | null;

  getRoomList: (rooms: RoomSummary[]) => void;
  changeNumPlayer: (targetRoomId: number, nowCurrentPlayers: number) => void;
  deleteRoom: (deletedRoomId: number) => void;
  createRoom: (newRoom: RoomSummary) => void;
  updateRoom: (targetRoomId: number, nowCurrentPlayers: number) => void;
  setLoading: (loading: boolean) => void;
  setRefreshing: (refreshing: boolean) => void;
  clearRoomList: () => void;
}

const useLobbyStore = create<LobbyStoreType>()((set) => ({
  roomList: [],
  isLoading: false,
  isRefreshing: false,
  lastUpdated: null,

  getRoomList: (rooms) => set(() => ({ roomList: rooms })),

  createRoom: (newRoom) =>
    set((state) => ({
      roomList: [...state.roomList, newRoom],
    })),

  changeNumPlayer: (targetRoomId, nowCurrentPlayers) =>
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

  updateRoom: (targetRoomId, nowCurrentPlayers) =>
    set((state) => ({
      roomList: state.roomList.map((room) =>
        room.roomId === targetRoomId
          ? { ...room, currentPlayers: nowCurrentPlayers }
          : room
      ),
      lastUpdated: new Date(),
    })),

  setLoading: (loading) => set(() => ({ isLoading: loading })),

  setRefreshing: (refreshing) => set(() => ({ isRefreshing: refreshing })),

  clearRoomList: () =>
    set(() => ({
      roomList: [],
      isLoading: false,
      isRefreshing: false,
      lastUpdated: null,
    })),
}));

export default useLobbyStore;

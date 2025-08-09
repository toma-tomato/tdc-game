import type { RoomSummary } from "@/types/room/roomSummary";
import { create } from "zustand";

interface LobbyStoreType {
  roomList: RoomSummary[];
  isLoading: boolean;
  isRefreshing: boolean;
  lastUpdated: Date | null;
  loadingTimeoutCancel: (() => void) | null;
  refreshTimeoutCancel: (() => void) | null;

  getRoomList: (rooms: RoomSummary[]) => void;
  changeNumPlayer: (targetRoomId: number, nowCurrentPlayers: number) => void;
  deleteRoom: (deletedRoomId: number) => void;
  createRoom: (newRoom: RoomSummary) => void;
  updateRoom: (targetRoomId: number, updatedRoom: RoomSummary) => void;
  setLoading: (loading: boolean) => void;
  setRefreshing: (refreshing: boolean) => void;
  setLoadingTimeoutCancel: (cancel: (() => void) | null) => void;
  setRefreshTimeoutCancel: (cancel: (() => void) | null) => void;
  clearRoomList: () => void;
}

const useLobbyStore = create<LobbyStoreType>()((set, get) => ({
  roomList: [],
  isLoading: false,
  isRefreshing: false,
  lastUpdated: null,
  loadingTimeoutCancel: null,
  refreshTimeoutCancel: null,

  getRoomList: (rooms) => {
    // 기존 타임아웃들 취소
    const state = get();
    if (state.loadingTimeoutCancel) {
      state.loadingTimeoutCancel();
    }
    if (state.refreshTimeoutCancel) {
      state.refreshTimeoutCancel();
    }

    set(() => ({
      roomList: rooms,
      isLoading: false,
      isRefreshing: false,
      lastUpdated: new Date(),
      loadingTimeoutCancel: null,
      refreshTimeoutCancel: null,
    }));
  },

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

  updateRoom: (targetRoomId, updatedRoom) =>
    set((state) => ({
      roomList: state.roomList.map((room) =>
        room.roomId === targetRoomId ? updatedRoom : room
      ),
      lastUpdated: new Date(),
    })),

  setLoading: (loading) => set(() => ({ isLoading: loading })),

  setRefreshing: (refreshing) => set(() => ({ isRefreshing: refreshing })),

  setLoadingTimeoutCancel: (cancel) =>
    set(() => ({ loadingTimeoutCancel: cancel })),

  setRefreshTimeoutCancel: (cancel) =>
    set(() => ({ refreshTimeoutCancel: cancel })),

  clearRoomList: () =>
    set(() => ({
      roomList: [],
      isLoading: false,
      isRefreshing: false,
      lastUpdated: null,
      loadingTimeoutCancel: null,
      refreshTimeoutCancel: null,
    })),
}));

export default useLobbyStore;

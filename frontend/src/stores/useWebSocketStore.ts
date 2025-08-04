// 게임방의 룸 상태 관리
import { Client, StompSubscription } from "@stomp/stompjs";
import { create } from "zustand";

type WebsocketStoreType = {
  client: Client | null;
  connected: boolean;
  subscription: StompSubscription | null;

  setClient: (client: Client | null) => void;
  setConnected: (connected: boolean) => void;
  setSubscription: (subscription: StompSubscription | undefined) => void;
  clearSubscription: () => void;
};

// 상태 표현
const useWebsocketStore = create<WebsocketStoreType>((set) => ({
  client: null,
  connected: false,
  subscription: null,

  setClient: (client) => set({ client }),
  setConnected: (connected) => set({ connected }),
  setSubscription: (subscription) => set({ subscription }),
  clearSubscription: () => set({ subscription: null }),
}));

export default useWebsocketStore;

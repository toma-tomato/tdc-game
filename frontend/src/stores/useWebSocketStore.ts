// 게임방의 룸 상태 관리
import { Client, StompSubscription } from "@stomp/stompjs";
import { create } from "zustand";

type WebsocketStoreType = {
  client: Client | null;
  connected: boolean;
  subscriptions: StompSubscription[] | null;

  setClient: (client: Client | null) => void;
  setConnected: (connected: boolean) => void;
  setSubscription: (subscriptions: StompSubscription[] | undefined) => void;
  clearSubscription: () => void;
};

// 상태 표현
const useWebsocketStore = create<WebsocketStoreType>((set) => ({
  client: null,
  connected: false,
  subscriptions: null,

  setClient: (client) => set({ client }),
  setConnected: (connected) => set({ connected }),
  setSubscription: (subscriptions) => set({ subscriptions }),
  clearSubscription: () => set({ subscriptions: null }),
}));

export default useWebsocketStore;

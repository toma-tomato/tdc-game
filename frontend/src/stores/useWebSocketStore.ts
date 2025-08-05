import { Client, StompSubscription } from "@stomp/stompjs";
import { create } from "zustand";

type WebsocketStoreType = {
  client: Client | null;
  subscriptions: Record<string, StompSubscription>;

  setClient: (client: Client | null) => void;
  addSubscription: (topic: string, sub: StompSubscription) => void;
  getSubscription: (topic: string) => StompSubscription | undefined;
  getAllSubscriptions: () => Record<string, StompSubscription>;
  removeSubscription: (topic: string) => void;
  clearAllSubscriptions: () => void;
};

// 상태 표현
const useWebsocketStore = create<WebsocketStoreType>((set, get) => ({
  client: null,
  subscriptions: {},

  // WS Client 설정
  setClient: (client) => set({ client }),

  // 구독 채널 추가
  addSubscription: (topic: string, sub: StompSubscription) =>
    set((state) => ({
      ...state.subscriptions,
      [topic]: sub,
    })),

  // 구독 채널 Search
  getSubscription: (topic) => get().subscriptions[topic],

  // 구독 채널 List 반환
  getAllSubscriptions: () => get().subscriptions,

  // 구독 채널 삭제
  removeSubscription: (topic) => {
    set((state) => {
      const { [topic]: _, ...rest } = state.subscriptions;
      return { subscriptions: rest };
    });
  },

  // 구독 채널 초기화
  clearAllSubscriptions: () => {
    set({ subscriptions: {} });
  },
}));

export default useWebsocketStore;

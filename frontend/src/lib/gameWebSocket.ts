import useRoomStore from "@/stores/roomStore";
// import useUserStore from "@/stores/userStore";
import useWebsocketStore from "@/stores/useWebSocketStore";
import type { ChatResponse } from "@/types/chat";
import type { StompSubscription } from "@stomp/stompjs";

// 방 입장 WS
export function joinRoom(roomId: number) {
  const stompClient = useWebsocketStore.getState().client;
  const subscriptions: StompSubscription[] = [];

  const subsData = [
    // { topic: `/topic/games/${roomId}/`, handler: onSystem },
    { topic: `/topic/games/${roomId}/chat`, handler: onChat },
    // { topic: `/topic/games/${roomId}/history`, handler: onHistory },
  ];
  if (!stompClient) return;

  subsData.forEach(({ topic, handler }) => {
    const subscription = stompClient.subscribe(topic, (msg) => {
      const data = JSON.parse(msg.body);
      handler(data);
    });
    subscriptions.push(subscription);
  });

  useWebsocketStore.getState().setSubscription(subscriptions);
}

// 방 퇴장 WS
export function leaveRoom() {
  const store = useWebsocketStore.getState();
  console.log("방 퇴장");

  const subscriptionList = store.subscriptions;

  if (!subscriptionList) return;

  subscriptionList.forEach((subscription) => {
    subscription.unsubscribe();
  });
  store.clearSubscription();
}

// 채팅 발신 WS
export function sendChat(roomId: number, content: string) {
  const stompClient = useWebsocketStore.getState().client;

  stompClient?.publish({
    destination: `/app/games/${roomId}/chat`,
    body: JSON.stringify({ message: content }),
    headers: {
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJjYXRlZ29yeSI6ImFjY2VzcyIsInVzZXJJZCI6MSwibmlja25hbWUiOiJ0ZXN0MTExMSIsInJvbGUiOiJVU0VSIiwiaWF0IjoxNzU0Mjk1ODAyLCJleHAiOjE3NTY4ODc4MDJ9.qe5oXJuK9JRLs7DVe7QJ-NJwrvfHqjV85Eo6k-Vzp1E",
    },
  });
}

// 채팅 수신 WS
function onChat(response: ChatResponse) {
  const { nickname, message, timestamp } = response.payload;
  useRoomStore.getState().addChatting(nickname, message, timestamp);
}

// 게임 시작 WS
export function gameStart(roomId: number) {
  const stompClient = useWebsocketStore.getState().client;
  stompClient?.publish({
    destination: `/app/games/${roomId}/start`,
    headers: {
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJjYXRlZ29yeSI6ImFjY2VzcyIsInVzZXJJZCI6MSwibmlja25hbWUiOiJ0ZXN0MTExMSIsInJvbGUiOiJVU0VSIiwiaWF0IjoxNzU0Mjk1ODAyLCJleHAiOjE3NTY4ODc4MDJ9.qe5oXJuK9JRLs7DVe7QJ-NJwrvfHqjV85Eo6k-Vzp1E",
    },
  });
}

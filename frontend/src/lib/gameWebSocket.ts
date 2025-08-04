import useWebsocketStore from "@/stores/useWebSocketStore";

export function joinRoom(roomId: number) {
  const store = useWebsocketStore.getState();
  const stompClient = store.client;

  if (!stompClient) return;

  const subscription = stompClient?.subscribe(`/game/${roomId}`, (message) => {
    const jsonResponse = JSON.parse(message.body);
    console.log(jsonResponse.eventType, `: ${roomId}번 방 메시지 수신`);
  });

  store.setSubscription(subscription);
}

export function leaveRoom() {
  const store = useWebsocketStore.getState();
  console.log("방 퇴장");

  store.subscription?.unsubscribe();
  store.clearSubscription();
}

export function sendChat(roomId: number, username: string, content: string) {
  const stompClient = useWebsocketStore.getState().client;
  const newChatLog = {
    message: content,
    sender: username,
    timestamp: Date(),
  };
  stompClient?.publish({
    destination: `/game/${roomId}`,
    body: JSON.stringify(newChatLog),
  });
}

export function gameStart(roomId: number) {
  const stompClient = useWebsocketStore.getState().client;
  stompClient?.publish({
    destination: `/app/games/${roomId}/start`,
    headers: {
      Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJjYXRlZ29yeSI6ImFjY2VzcyIsInVzZXJJZCI6MSwibmlja25hbWUiOiJ0ZXN0MTExMSIsInJvbGUiOiJVU0VSIiwiaWF0IjoxNzU0Mjk1ODAyLCJleHAiOjE3NTY4ODc4MDJ9.qe5oXJuK9JRLs7DVe7QJ-NJwrvfHqjV85Eo6k-Vzp1E"
    }
  });
}

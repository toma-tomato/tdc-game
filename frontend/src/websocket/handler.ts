import useRoomStore from "@/stores/roomStore";
import type { WebsocketResponse } from "@/types/game";

// 개인 메시지 수신 WS
// /user/queue/game
export function onPersonal(response: WebsocketResponse) {
  switch (response.eventType) {
    // 방 입장 (개인)
    case "ROOM_JOINED":
      break;

    // 방 생성 및 입장 (방장)
    case "ROOM_CREATED":
      break;

    // 질문 수신 (방장)
    case "QUESTION_SEND":
      break;

    // 답변 수신 (참가자)
    case "RESPOND_QUESTION":
      break;

    // 추리한 정답 수신 (방장)
    case "GUESS_SEND":
      break;

    // 오류 발생
    case "ERROR":
      break;
  }
}

// Lobby에서 WS 수신
// /topic/lobby
export function onLobby(response: WebsocketResponse) {}

// Chatting에서 WS 수신
// /topic/games/${roomId}/chat
export function onChat(response: WebsocketResponse) {
  switch (response.eventType) {
    case "CHAT":
      useRoomStore
        .getState()
        .addChatting(
          response.payload.nickname,
          response.payload.message,
          response.payload.timestamp
        );
      break;
  }
}

// History에서 WS 수신
// /topic/games/${roomId}/history
export function onHistory(response: WebsocketResponse) {}

// Game Start WS 수신
// /topic/games/${roomId}/start

import { Client, Stomp } from "@stomp/stompjs";
import SockJS from "sockjs-client";

// 전역 상태
let stompClient: Client;
let connected = false;
let currentUserId: number = 0;
let currentUsername: string = "";

// 시스템 메시지를 출력하는 유틸 함수
function addMessage(message: string, type: "system" | "user" = "system") {
  console.log(`[${type.toUpperCase()}] ${message}`);
}

// 연결 후 UI 업데이트 (구현 필요)
function updateUI(): void {
  // 실제 구현에서 UI를 리렌더링하거나 상태를 업데이트하는 코드 필요
}

// 채널 구독 처리 (구현 필요)
function subscribeToChannels(): void {
  // stompClient?.subscribe("/topic/room/" + currentRoomId, onMessageReceived);
}

export function openConnect(roomId: string): void {
  // 라이브러리 로딩 확인
  if (typeof SockJS === "undefined") {
    addMessage("SockJS 라이브러리가 로드되지 않았습니다.", "system");
    return;
  }

  if (typeof Stomp === "undefined") {
    addMessage("Stomp 라이브러리가 로드되지 않았습니다.", "system");
    return;
  }

  // DOM 요소. 추후 React State 사용
  const serverUrlInput = document.getElementById(
    "serverUrl"
  ) as HTMLInputElement | null;
  const userIdInput = document.getElementById(
    "userId"
  ) as HTMLInputElement | null;
  const usernameInput = document.getElementById(
    "username"
  ) as HTMLInputElement | null;

  if (!serverUrlInput || !userIdInput || !usernameInput) {
    alert("입력 필드를 찾을 수 없습니다.");
    return;
  }

  const serverUrl = serverUrlInput.value.trim();
  const userId = userIdInput.value.trim();
  const username = usernameInput.value.trim();

  if (!serverUrl || !userId || !username) {
    alert("모든 필드를 입력해주세요!");
    return;
  }

  currentUserId = parseInt(userId, 10);
  currentUsername = username;

  addMessage(`${serverUrl}에 연결 시도 중...`, "system");

  try {
    const socket = new SockJS(serverUrl);
    stompClient = new Client({
      brokerURL: "http://70.12.247.130:8080/ws",
      webSocketFactory: () => socket as WebSocket,
      // ✅ userId를 헤더에 담아 서버로 전달
      connectHeaders: {
        userId: currentUserId.toString(),
      },
      // 디버그 Logging 설정
      debug: (str: string) => {
        if (
          str.includes("Connected") ||
          str.includes("ERROR") ||
          str.includes("DISCONNECT")
        ) {
          console.log("STOMP: " + str);
        }
      },
      // 연결 성공
      onConnect: (frame) => {
        connected = true;
        updateUI();
        addMessage(`방 ${roomId}에 연결 성공!`, "system");
        console.log(frame);
        stompClient.subscribe(`room/${roomId}`, (message) => {
          console.log(message);
        });
      },
      // Stomp 에러
      onStompError: (frame) => {
        connected = false;
        updateUI();
        addMessage(`STOMP 에러: ${frame.headers["message"]}`, "system");
      },
      // webSocket 에러
      onWebSocketError: (event) => {
        connected = false;
        updateUI();
        addMessage(`WebSocket 연결 오류: ${event}`, "system");
      },
      // 연결 끊어짐
      onDisconnect: () => {
        connected = false;
        updateUI();
        addMessage("연결이 끊어졌습니다.", "system");
      },

      // 하트비트 설정
      heartbeatIncoming: 20000,
      heartbeatOutgoing: 20000,
    });

    // 연결 시작
    stompClient.activate();
  } catch (error) {
    console.error("연결 중 에러:", error);
    addMessage("연결 중 에러: " + error.message, "system");
    connected = false;
    updateUI();
  }
}

export function closeConnect() {
  stompClient.deactivate();
}

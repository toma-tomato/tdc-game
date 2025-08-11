import useWebsocketStore from "@/stores/useWebSocketStore";
import { AnswerStatus } from "@/types/game/game";

// 방 입장 요청을 WebSocket을 통해 서버에 발신하는 함수
function publishWS(destination: string, body?: object) {
  const stompClient = useWebsocketStore.getState().client;

  const storageString = localStorage.getItem("auth-storage");
  if (!storageString) {
    console.warn("저장된 정보가 없습니다.");
    return;
  }

  const accessToken = JSON.parse(storageString).state.accessToken;
  if (!stompClient || !accessToken) {
    console.warn("WebSocket client 또는 token이 없습니다.");
    return;
  }

  stompClient?.publish({
    destination,
    body: body ? JSON.stringify(body) : undefined,
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

// 방 조회 발신 WS
export function sendGetRoomList() {
  publishWS("/app/room/list", {});
}

// 방 생성 발신 WS
export function sendCreateRoom(
  maxPlayers: number,
  timeLimit: number,
  problemInfo: { problemId: string; problemType: "CUSTOM" | "ORIGINAL" }
) {
  publishWS("/app/room/create", { maxPlayers, timeLimit, problemInfo });
}

// 방 입장 발신 WS
export function sendJoinRoom(roomId: number) {
  publishWS("/app/room/join", { roomId });
}

// 방 퇴장 발신 WS
export function sendLeaveRoom(roomId: number) {
  publishWS("/app/room/leave", { roomId });
}

// 채팅 발신 WS
export function sendChat(roomId: number, content: string) {
  publishWS(`/app/games/${roomId}/chat`, { message: content });
}

// 준비 상태 발신 WS
export function sendReady(roomId: number, isReady: boolean) {
  publishWS(`/app/room/ready`, {
    roomId,
    readyState: isReady ? "READY" : "WAITING",
  });
}

// 문제 변경 발신 WS
export function sendChangeProblem(
  problemId: string,
  problemType: "ORIGINAL" | "CUSTOM"
) {
  publishWS(`/app/room/problem/update`, { problemId, problemType });
}

// 방 설정 변경 발신 WS
export function sendChangeSettings(
  roomId: number,
  maxPlayers: number,
  timeLimit: number
) {
  publishWS(`/app/room/settings`, { roomId, maxPlayers, timeLimit });
}

// 방장 권한 이양 발신 WS
export function sendTransferHost(roomId: number, targetUserId: number) {
  publishWS(`/app/room/transfer-host`, {
    roomId,
    targetUserId,
  });
}

// 방장 권한 응답 발신 WS
export function sendRespondHostTransfer(roomId: number, accept: boolean) {
  publishWS(`/app/room/respond-host-transfer`, {
    roomId,
    accept,
  });
}

// 게임 시작 발신 WS
export function sendGameStart(roomId: number) {
  publishWS(`/app/games/${roomId}/start`, {});
}

// 질문 발신 WS
export function sendQuestion(roomId: number, content: string) {
  publishWS(`/app/games/${roomId}/question`, { question: content });
}

// 답변 발신 WS
export function sendReply(
  roomId: number,
  questionerId: number,
  question: string,
  answerStatus: AnswerStatus
) {
  publishWS(`/app/games/${roomId}/respond-question`, {
    questionerId,
    question,
    answerStatus,
  });
}

// 정답 추리 발신 WS
export function sendAnswer(roomId: number, content: string) {
  publishWS(`/app/games/${roomId}/guess`, { question: content });
}

// 정답 판정 발신 WS (작업 중)
export function sendJudgement(
  roomId: number,
  senderId: number,
  guess: string,
  answerStatus: AnswerStatus
) {
  publishWS(`/app/games/${roomId}/respond-guess`, {
    senderId,
    guess,
    answerStatus,
  });
}

// 턴 넘기기 발신 WS
export function sendTurnOver(roomId: number) {
  console.log("차례 넘기기 메시지 전송:", {
    roomId,
    destination: `/app/games/${roomId}/pass-turn`
  });
  
  // 서버로 메시지 전송
  publishWS(`/app/games/${roomId}/pass-turn`, {});
  
  // 임시 해결책: 클라이언트에서 직접 NEXT_TURN 이벤트 시뮬레이션
  // 서버에서 NEXT_TURN 이벤트가 오지 않는 경우를 대비
  setTimeout(() => {
    import("@/stores/gameStore").then(({ default: useGameStore }) => {
      const { players, currentPlayer } = useGameStore.getState();
      
      if (players.length > 0 && currentPlayer) {
        const currentIndex = players.findIndex(p => p.id === currentPlayer.id);
        if (currentIndex !== -1) {
          const nextIndex = (currentIndex + 1) % players.length;
          const nextPlayer = players[nextIndex];
          
          console.log("클라이언트에서 NEXT_TURN 이벤트 시뮬레이션:", {
            from: currentPlayer.name,
            to: nextPlayer.name,
            nextPlayerId: nextPlayer.id
          });
          
          // NEXT_TURN 이벤트 시뮬레이션을 위해 직접 채팅으로 전송
          publishWS(`/app/games/${roomId}/chat`, {
            message: `__NEXT_TURN__${nextPlayer.id}__${nextPlayer.name}__`
          });
        }
      }
    });
  }, 500); // 0.5초 후 실행 (서버 응답 대기)
}

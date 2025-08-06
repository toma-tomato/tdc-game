import useGameStore from "@/stores/gameStore";
// import useProblemStore from "@/stores/problemStore";
import useRoomStore from "@/stores/roomStore";
import { type WebsocketResponse } from "@/types/game";

// 개인 메시지 수신 WS
// /user/queue/game
export function onPersonal(response: WebsocketResponse) {
  const payload = response.payload;
  // const setRoom = useRoomStore.getState().setRoom;
  // const setProblem = useProblemStore.getState().joinAsPlayer;

  switch (response.eventType) {
    // 방 입장 (개인)
    case "ROOM_JOINED":
      // // 방 정보 설정
      // setRoom({
      //   roomId: payload.roomId,
      //   gameState: payload.state,
      //   maxPlayers: payload.maxPlayers,
      //   numPlayers: payload.currentPlayers,
      //   hostId: payload.hostId,
      //   participants: payload.players.map((player) => ({
      //     id: player.userId,
      //     name: player.nickname,
      //     isHost: player.role === "HOST" ? true : false,
      //     status: "READY",
      //   })),
      // });
      // // 문제 정보 설정 (참가자 기준)
      // setProblem({
      //   problemId: payload.problem.problemId,
      //   title: payload.problem.title,
      //   content: payload.problem.content,
      //   answer: "",
      //   difficulty: payload.problem.difficulty,
      //   genres: payload.problem.genres,
      //   createdBy: payload.problem.creator.nickname,
      //   problemType: payload.problem.source, // 추후 AI 추가 예정
      // });
      break;

    // 방 생성 및 입장 (방장)
    case "ROOM_CREATED":
      break;

    // 질문 수신 (방장)
    case "QUESTION_SEND":
      useGameStore
        .getState()
        .addInteraction(
          "question",
          payload.questionRequestDto.senderId,
          payload.questionRequestDto.question
        );
      break;

    // 질문에 대한 답변 수신 (참가자)
    // 정답 시도에 대한 것만 온다
    case "RESPOND_QUESTION":
      if (payload.nextGuessDto.senderId)
        useGameStore
          .getState()
          .addInteraction(
            "answer",
            payload.nextGuessDto.senderId,
            payload.nextGuessDto.question
          );
      break;

    // 추리한 정답 수신 (방장)
    case "GUESS_SEND":
      useGameStore
        .getState()
        .addInteraction("answer", payload.senderId, payload.guess);
      break;

    // 턴 넘기기 수신 (넘긴 사람, 받은 사람)
    case "NEXT_TURN":
      break;

    // 오류 발생
    case "ERROR":
      console.log(payload);
      break;
  }
}

// Lobby에서 WS 수신
// /topic/lobby
export function onLobby(response: WebsocketResponse) {
  const payload = response.payload;
  switch (response.eventType) {
    case "ROOM_UPDATED":
      break;
  }
}

// 방 내부 정보 WS 수신
// /topic/games/${roomId}
export function onRoom(response: WebsocketResponse) {
  const payload = response.payload;
  switch (response.eventType) {
    case "PLAYER_JOINED":
      useRoomStore.getState().joinPlayer(
        {
          id: payload.userId,
          name: payload.nickname,
          isHost: payload.role === "HOST" ? true : false,
          status: payload.state,
        },
        payload.currentPlayers
      );
      break;
  }
}

// Chatting에서 WS 수신
// /topic/games/${roomId}/chat
export function onChat(response: WebsocketResponse) {
  const payload = response.payload;

  switch (response.eventType) {
    // 채팅창 정보 수신
    case "CHAT":
      useRoomStore
        .getState()
        .addChatting(payload.nickname, payload.message, payload.timestamp);
      break;

    // 질문에 대한 답변 수신
    case "QUESTION":
      useGameStore.getState().putReply(payload.answer);
      break;

    // 정답에 대한 결과 수신
    case "RESPOND_GUESS":
      useGameStore.getState().putReply(payload.answer);
      break;
  }
}

// History에서 WS 수신
// /topic/games/${roomId}/history
export function onHistory(response: WebsocketResponse) {}

// Game Start WS 수신
// /topic/games/${roomId}/start
export function onGameStart(response: WebsocketResponse) {
  const gameStart = useGameStore.getState().gameStart;
  const payload = response.payload;
  switch (response.eventType) {
    case "GAME_STARTED":
      console.log(payload);
      gameStart(
        payload.roomId,
        payload.players.map((player) => ({
          id: player.userId,
          name: player.nickname,
          isHost: player.role === "HOST" ? true : false,
          status: player.state,
          answerAttempts: player.answerAttempts,
        })),
        payload.gameStatus.remainingQuestions,
        payload.gameStatus.totalQuestions
      );
      break;
  }
}

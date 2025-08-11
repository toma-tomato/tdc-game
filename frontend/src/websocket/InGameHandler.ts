import useGameStore from "@/stores/gameStore";
import useProblemStore from "@/stores/problemStore";
import useRoomStore from "@/stores/roomStore";
import { type WebsocketResponse } from "@/types/game/game";

// 방 내부 정보 WS 전체 수신
// /topic/games/${roomId}
export function onRoom(response: WebsocketResponse) {
  console.log("Room Msg: ", response.eventType);

  const payload = response.payload;
  const updateRoomStatus = useRoomStore.getState().updateRoomStatus;
  const addChatting = useRoomStore.getState().addChatting;
  const openAnswer = useProblemStore.getState().openAnswer;
  const { gameStart, gameOver, nextTurn } = useGameStore.getState();

  console.log(payload);
  switch (response.eventType) {
    // 게임 시작
    case "GAME_STARTED": {
      const gameData = payload.gameInfoResponseDto;
      const clearChattings = useRoomStore.getState().clearChattings;

      // 게임 시작 시 채팅창 초기화
      clearChattings();

      gameStart(
        gameData.roomId,
        gameData.players.map((player: any) => ({
          id: player.userId,
          name: player.nickname,
          isHost: player.role === "HOST",
          status: "PLAYING",
          answerAttempts: player.answerAttempts,
        })),
        gameData.gameStatus.remainingQuestions,
        gameData.gameStatus.totalQuestions,
        {
          id: gameData.currentTurn.questionerId,
          name: gameData.currentTurn.nickname,
          isHost: false,
          status: "PLAYING",
        }
      );
      updateRoomStatus(gameData.roomState);
      addChatting("system", `게임이 시작되었습니다!`, new Date().toISOString());
      break;
    }

    // 게임 종료
    case "END_GAME":
      openAnswer(payload.problem.answer);
      updateRoomStatus("WAITING");
      gameOver(
        payload.endReason,
        payload.winnerInfo?.winnerId ?? 0,
        payload.winnerInfo?.nickname ?? "",
        payload.problem?.guess ?? "",
        payload.totalQuestionCount ?? 0,
        payload.playTime ?? ""
      );
      break;

    // 턴 넘기기 수신 (모든 참가자)
    case "NEXT_TURN":
      console.log("NEXT_TURN 브로드캐스트 이벤트 수신:", {
        nextPlayerId: payload.nextPlayerId,
        nextPlayerNickname: payload.nextPlayerNickname,
        currentState: useGameStore.getState(),
      });
      nextTurn(payload.nextPlayerId);
      console.log("NEXT_TURN 브로드캐스트 처리 완료:", {
        newCurrentPlayer: useGameStore.getState().currentPlayer,
      });
      break;
  }
}

// Chatting WS 전체 수신
// /topic/games/${roomId}/chat
export function onChat(response: WebsocketResponse) {
  console.log("Chatting Msg: ", response.eventType);

  const payload = response.payload;
  const playerList = useGameStore.getState().players;
  const addChatting = useRoomStore.getState().addChatting;
  const addInteraction = useGameStore.getState().addInteraction;
  const nextTurn = useGameStore.getState().nextTurn;
  // 임시 Interaction 추가 코드

  const getPlayerName = (id: number): string =>
    playerList.find((player) => player.id === id)?.name ?? "Unknown";

  const displayReply = (answer: string) => {
    switch (answer) {
      case "CORRECT":
        return "맞습니다. ⭕";
      case "INCORRECT":
        return "아닙니다. ❌";
      case "IRRELEVANT":
        return "상관없습니다. 🟡";
      default:
        return "❓";
    }
  };

  const displayAnswerWait = (username: string) => {
    return `${username}님이 추리 결과를 기다리고 있습니다...`;
  };

  const displayJudge = (answer: string) => {
    switch (answer) {
      case "CORRECT":
        return "정답입니다! ⭕";
      case "INCORRECT":
        return "아닙니다. ❌";
    }
  };

  console.log(payload);
  switch (response.eventType) {
    // 상호 대화 정보 수신
    case "CHAT":
      // 특수 메시지로 턴 패스 이벤트 감지
      if (payload.message && payload.message.startsWith("__TURN_PASSED__")) {
        const parts = payload.message.split("__");
        if (parts.length >= 4) {
          const nextPlayerId = parseInt(parts[2]);
          const nextPlayerName = parts[3];

          console.log("채팅을 통한 턴 패스 이벤트 감지:", {
            nextPlayerId,
            nextPlayerName,
          });

          // 다른 플레이어들도 즉시 턴 변경
          nextTurn(nextPlayerId);
        }
      } else {
        // 일반 채팅 메시지 처리
        addChatting(
          payload.nickname,
          payload.message,
          new Date().toISOString()
        );
      }
      break;

    // 유저 퇴장 시스템 메시지
    case "LEAVE_PLAYER":
      addChatting(
        "system",
        `${payload.nickname}님이 방을 나갔습니다.`,
        payload.timestamp || new Date().toISOString()
      );
      break;

    // 질문 응답 수신
    case "QUESTION":
      addChatting(
        getPlayerName(payload.questionRequestDto.senderId),
        payload.questionRequestDto.question,
        new Date().toISOString()
      );
      // 질문을 보낸 참가자도 자신의 질문을 currentQuestion으로 설정
      // 이렇게 하면 질문자도 "응답을 기다리는 중" 상태를 볼 수 있음
      addInteraction(
        "QUESTION",
        payload.questionRequestDto.senderId,
        payload.questionRequestDto.question
      );
      break;

    // 질문 답변 수신
    case "RESPOND_QUESTION": {
      const { qnA = {}, nextGuessDto = {} } = payload;
      const question = qnA.question ?? "(질문 없음)";
      const answerText = displayReply(qnA.answer ?? "UNKNOWN");

      console.log("RESPOND_QUESTION 이벤트 수신:", {
        qnA,
        nextGuessDto,
        currentState: useGameStore.getState(),
      });

      // 질문과 답변만 출력
      addChatting(
        getPlayerName(qnA.questionerId ?? -1),
        `${question} - ${answerText}`,
        new Date().toISOString()
      );

      // currentQuestion을 정리하여 질문 제출자의 UI 상태 업데이트
      const { clearCurrentQuestion, addHistory } = useGameStore.getState();

      // 히스토리에 질문-답변 추가 (중복 체크는 addHistory 내부에서 처리)
      addHistory(
        "QUESTION",
        qnA.questionerId ?? -1,
        question,
        qnA.answer ?? "UNKNOWN"
      );

      // 현재 질문 정리 - 이것이 질문 제출자의 UI 상태를 업데이트함
      clearCurrentQuestion();

      console.log("RESPOND_QUESTION 처리 완료:", {
        currentState: useGameStore.getState(),
        clearedCurrentQuestion: true,
      });

      // nextGuessDto가 있으면 다음 정답 시도자에게 턴을 넘김
      // 없으면 질문자 다음 플레이어에게 턴을 넘김
      if (nextGuessDto?.senderId) {
        console.log("다음 정답 시도자에게 턴 넘김:", nextGuessDto.senderId);
        nextTurn(nextGuessDto.senderId);
      } else {
        // nextGuessDto.senderId가 null인 경우 질문자 다음 플레이어에게 턴 넘김
        const currentState = useGameStore.getState();
        const players = currentState.players;
        const currentQuestionerId = qnA.questionerId;

        if (players.length > 0 && currentQuestionerId) {
          const currentIndex = players.findIndex(
            (p) => p.id === currentQuestionerId
          );
          if (currentIndex !== -1) {
            // 다음 플레이어 찾기 (순환)
            const nextIndex = (currentIndex + 1) % players.length;
            const nextPlayer = players[nextIndex];

            console.log("질문자 다음 플레이어에게 턴 넘김:", {
              currentQuestionerId,
              currentIndex,
              nextIndex,
              nextPlayerId: nextPlayer.id,
              nextPlayerName: nextPlayer.name,
            });

            nextTurn(nextPlayer.id);
          } else {
            console.log(
              "RESPOND_QUESTION 완료 - 서버의 NEXT_TURN 이벤트 대기 중"
            );
          }
        } else {
          console.log(
            "RESPOND_QUESTION 완료 - 서버의 NEXT_TURN 이벤트 대기 중"
          );
        }
      }
      break;
    }

    // 추리 응답 수신
    // 단순 표기 정보로 대응
    case "GUESS_SEND": {
      const player =
        playerList.find((player) => player.id === payload.senderId)?.name ??
        "Unknown";
      addChatting(player, displayAnswerWait(player), new Date().toISOString());
      break;
    }

    // 정답에 대한 결과 수신
    case "RESPOND_GUESS":
      addChatting(
        playerList.find((player) => player.id === payload.questionerId)?.name ??
          "Unknown",
        `${payload.question} - ${displayJudge(payload.answer)}`,
        new Date().toISOString()
      );
      break;
  }
}

// History WS 전체 수신
// /topic/games/${roomId}/history
export function onHistory(response: WebsocketResponse) {
  const payload = response.payload;
  console.log("History Msg: ", response.eventType);

  const addHistory = useGameStore.getState().addHistory;

  addHistory(
    response.eventType as "QUESTION" | "GUESS",
    payload.questionerId,
    payload.question,
    payload.answer
  );
}

// 인게임 WS 개인 수신
// /user/queue/game
export function onPersonalGame(response: WebsocketResponse) {
  console.log("Personal Msg: ", response.eventType);

  const payload = response.payload;
  const addInteraction = useGameStore.getState().addInteraction;
  const nextTurn = useGameStore.getState().nextTurn;

  console.log(payload);
  switch (response.eventType) {
    // 방 입장 (개인)
    case "ROOM_JOINED": {
      const problem = payload.problem;

      // // 방 정보 설정
      setRoom({
        ...payload,
        participants: payload.players.map((player: any) => ({
          id: player.userId,
          name: player.nickname,
          isHost: player.role === "HOST",
          status: player.state,
        })),
        numPlayers: payload.currentPlayers,
      });
      // 문제 정보 설정 (참가자 기준)
      joinAsPlayer({
        ...problem,
        answer: "",
        createdBy: problem.creator.nickname,
        problemType: problem.source, // 추후 AI 추가 예정
      });

      console.log(useRoomStore.getState().roomId);
      console.log(useRoomStore.getState().players);
      console.log(useProblemStore.getState().title);
      console.log(useProblemStore.getState().answer);

      break;
    }

    // 준비 상태 내용 (참가자)
    case "READY_STATUS_CHANGED":
      // if (payload.success && payload.userId === myUserId) {
      //   useRoomStore.getState().toggleReady(myUserId);
      // }
      break;

    // 질문 수신 (방장)
    case "QUESTION_SEND":
      // addInteraction(
      //   "QUESTION",
      //   payload.questionRequestDto.senderId,
      //   payload.questionRequestDto.question
      // );
      break;

    // 추리한 정답 수신 (방장)
    case "GUESS_SEND":
      // addInteraction("GUESS", payload.senderId, payload.guess);
      break;

    // 질문 이후 가장 오래된 정답 시도 수신 (방장)
    case "RESPOND_QUESTION": {
      // const next = payload.nextGuessDto;
      // if (next && next.senderId && next.guess) {
      //   addInteraction("GUESS", next.senderId, next.guess);
      // }
      break;
    }

    // 정답 채점 이후, 다음 정답 시도 수신 (방장)
    // 전체에게 결과 채팅 후, 개인에 전달되는 다음 시도 or turn
    case "RESPOND_GUESS": {
      // const next = payload;
      // if (next.senderId && next.guess) {
      //   addInteraction("GUESS", next.senderId, next.guess);
      // }
      break;
    }

    // 턴 넘기기 수신 (넘긴 사람, 받은 사람)
    case "NEXT_TURN":
      console.log("NEXT_TURN 이벤트 수신:", {
        nextPlayerId: payload.nextPlayerId,
        nextPlayerNickname: payload.nextPlayerNickname,
        currentState: useGameStore.getState(),
      });
      nextTurn(payload.nextPlayerId);
      console.log("NEXT_TURN 처리 완료:", {
        newCurrentPlayer: useGameStore.getState().currentPlayer,
        newCurrentQuestion: useGameStore.getState().currentQuestion,
      });
      break;

    // 정답 채점 결과 수신
    case "JUDGEMENT": {
      const { questionId, status, content } = payload;
      console.log(`정답 채점 결과: ${content} - ${status}`);

      // 정답 채점 후 서버에서 NEXT_TURN 이벤트를 보내므로
      // 클라이언트에서 자동으로 턴을 변경하지 않음
      // 서버의 턴 관리에 의존
      break;
    }

    // 오류 발생
    case "ERROR":
      console.error(payload);
      break;
  }
}

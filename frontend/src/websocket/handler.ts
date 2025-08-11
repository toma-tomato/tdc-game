import { openHostAcceptDialog } from "@/components/dialogs/TransferHostDialog";
import useGameStore from "@/stores/gameStore";
import useLobbyStore from "@/stores/lobbyStore";
import useProblemStore from "@/stores/problemStore";
import useRoomStore from "@/stores/roomStore";
import useUserStore from "@/stores/userStore";
import { type WebsocketResponse } from "@/types/game/game";
import { type User } from "@/types/user";

// 개인 메시지 WS 수신
// /user/queue/game
export function onPersonalGame(response: WebsocketResponse) {
  console.log("Personal Msg: ", response.eventType);

  const payload = response.payload;
  const { setRoom } = useRoomStore.getState();
  const addInteraction = useGameStore.getState().addInteraction;
  const nextTurn = useGameStore.getState().nextTurn;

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
      addInteraction(
        "QUESTION",
        payload.questionRequestDto.senderId,
        payload.questionRequestDto.question
      );

      // 서버에서 보내주는 남은 질문 수 업데이트
      if (payload.remainingQuestions !== undefined) {
        useGameStore
          .getState()
          .updateRemainingQuestions(payload.remainingQuestions);
      }
      break;

    // 추리한 정답 수신 (방장)
    case "GUESS_SEND":
      // addInteraction("GUESS", payload.senderId, payload.guess);
      break;

    // 질문 이후 가장 오래된 정답 시도 수신 (방장)
    case "RESPOND_QUESTION": {
      const next = payload.nextGuessDto;
      if (next && next.senderId && next.guess) {
        addInteraction("GUESS", next.senderId, next.guess);
      }
      break;
    }

    // 정답 채점 이후, 다음 정답 시도 수신 (방장)
    // 전체에게 결과 채팅 후, 개인에 전달되는 다음 시도 or turn
    case "RESPOND_GUESS": {
      const next = payload;
      if (next.senderId && next.guess) {
        addInteraction("GUESS", next.senderId, next.guess);
      }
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

// 방 설정 개인 WS 수신
// /user/queue/room
export function onRoomSetting(response: WebsocketResponse) {
  console.log("Room status Changed: ", response.eventType);
  const payload = response.payload;
  const getRoomList = useLobbyStore.getState().getRoomList;
  const { setRoom, resetRoom, updateSetting } = useRoomStore.getState();
  const { resetProblem, joinAsHost, joinAsPlayer } = useProblemStore.getState();

  switch (response.eventType) {
    // 방 목록 전체 수신
    case "ROOM_LIST": {
      const rooms = payload.rooms ?? [];
      getRoomList(
        rooms.map((room: any) => ({
          roomId: room.roomId,
          title: room.problem.title,
          currentPlayers: room.currentPlayers,
          maxPlayers: room.maxPlayers,
          gameState: room.state,
          problemType: room.problem.source,
          genres: room.problem.genres,
          difficulty: room.problem.difficulty,
          timeLimit: room.timeLimit,
          hostName:
            room.players.find((player: any) => player.userId === payload.hostId)
              ?.name ?? "",
        }))
      );
      break;
    }

    // 방 생성 및 입장 (방장)
    case "ROOM_CREATED": {
      const problem = payload.problem;

      setRoom({
        ...payload,
        participants: payload.players.map((player: any) => ({
          id: player.userId,
          name: player.nickname,
          isHost: player.role === "HOST" ? true : false,
          status: player.state,
        })),
        numPlayers: payload.currentPlayers,
      });
      // 문제 정보 설정 (방장 기준)
      joinAsHost({
        ...problem,
        createdBy: problem.creator.nickname,
        problemType: problem.source, // 추후 AI 추가 예정
      });
      break;
    }

    // 방 입장 (참가자)
    case "ROOM_JOINED": {
      const problem = payload.problem;

      setRoom({
        ...payload,
        participants: payload.players.map((player: any) => ({
          id: player.userId,
          name: player.nickname,
          isHost: player.role === "HOST" ? true : false,
          status: player.readyState,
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
      break;
    }

    // 방 퇴장
    case "ROOM_LEFT":
      resetRoom();
      resetProblem();
      break;

    // 대상자에게 방장 권한 요청 알림
    case "HOST_TRANSFER_REQUEST": {
      openHostAcceptDialog();
      // todo; state와 연결
      // console.log({
      //   requesterId: payload.requesterId,
      //   requesterNickname: payload.requesterNickname,
      //   roomId: payload.roomId,
      // });
      break;
    }

    // 방장에게 방장 권한 요청 전송 완료 알림
    case "HOST_TRANSFER_SENT": {
      // todo; state와 연결
      // console.log({
      //   targetUserId: payload.targetUserId,
      //   targetNickname: payload.targetNickname,
      //   message: payload.message,
      // });
      break;
    }

    // 방장에게 방장 권한 요청 거절 알림
    case "HOST_TRANSFER_DECLINED": {
      // todo; state와 연결
      // console.log({
      //   targetUserId: payload.targetUserId,
      //   targetNickname: payload.targetNickname,
      //   message: payload.message,
      // });
      break;
    }

    // 방 설정 변경 알림 (개인)
    case "ROOM_SETTINGS_UPDATED": {
      if (payload.updatedSettings) {
        updateSetting(
          payload.updatedSettings.maxPlayers,
          payload.updatedSettings.timeLimit
        );
      }
      break;
    }

    // 방 설정 변경 알림 (브로드캐스트)
    case "ROOM_SETTINGS_CHANGED": {
      updateSetting(payload.maxPlayers, payload.timeLimit);
      break;
    }

    // 문제 변경 알림
    case "PROBLEM_UPDATE_SUCCESS": {
      const problem = payload.problem;
      joinAsHost({
        ...problem,
        createdBy: problem.creator.nickname,
        problemType: problem.source, // 추후 AI 추가 예정
      });
      break;
    }
  }
}

// Lobby에서 WS 수신
// /topic/lobby
export function onLobby(response: WebsocketResponse) {
  console.log("Lobby Msg: ", response.eventType);

  const payload = response.payload;
  const { getRoomList, updateRoom, deleteRoom, createRoom } =
    useLobbyStore.getState();

  switch (response.eventType) {
    // 방 목록 전체 수신
    case "ROOM_LIST": {
      const rooms = payload.rooms ?? [];
      const mapedRoomList = rooms.map((room: any) => ({
        roomId: room.roomId,
        title: room.problem.title,
        currentPlayers: room.currentPlayers,
        maxPlayers: room.maxPlayers,
        gameState: room.state,
        problemType: room.problem.source,
        genres: room.problem.genres,
        difficulty: room.problem.difficulty,
        timeLimit: room.timeLimit,
        hostName:
          room.players.find((player: any) => player.userId === payload.hostId)
            ?.name ?? "",
      }));
      getRoomList(mapedRoomList);
      break;
    }

    // 방 업데이트 (참가자 수 변경, 상태 변경 등)
    case "ROOM_UPDATED": {
      console.log("방 정보 업데이트:", payload);
      if (payload.roomId) {
        const updatedRoom = {
          roomId: payload.roomId,
          title: payload.problem.title,
          currentPlayers: payload.currentPlayers,
          maxPlayers: payload.maxPlayers,
          gameState: payload.state,
          problemType: payload.problem.source,
          genres: payload.problem.genres,
          difficulty: payload.problem.difficulty,
          timeLimit: payload.timeLimit,
          hostName:
            payload.players.find(
              (player: any) => player.userId === payload.hostId
            )?.name ?? "",
        };
        updateRoom(payload.roomId, updatedRoom);
      }
      break;
    }

    // 새 방 생성됨
    case "ROOM_CREATED": {
      console.log("새 방 생성됨:", payload);
      if (payload.roomId) {
        createRoom({
          roomId: payload.roomId,
          title: payload.problem.title,
          currentPlayers: payload.currentPlayers,
          maxPlayers: payload.maxPlayers,
          gameState: payload.state,
          problemType: payload.problem.source,
          genres: payload.problem.genres,
          difficulty: payload.problem.difficulty,
          timeLimit: payload.timeLimit,
          hostName:
            payload.player.find(
              (player: any) => player.userId === payload.hostId
            )?.name ?? "",
        });
      }
      break;
    }

    // 방 삭제됨
    case "ROOM_DELETED": {
      console.log("방 삭제됨:", payload);
      if (payload.roomId) {
        deleteRoom(payload.roomId);
      }
      break;
    }

    // 방 상태 변경 (게임 시작/종료 등)
    case "ROOM_STATUS_CHANGED": {
      console.log("방 상태 변경됨:", payload);
      if (payload.roomId && payload.currentPlayers !== undefined) {
        updateRoom(payload.roomId, payload.currentPlayers);
      }
      break;
    }
  }
}

// 대기 상태 방 내부 정보 WS 수신
// /topic/room/${roomId}
export function onWaitingRoom(response: WebsocketResponse) {
  console.log("Waiting Msg: ", response.eventType);
  const payload = response.payload;
  const { joinAsPlayer, joinAsHost } = useProblemStore.getState();
  const {
    joinPlayer,
    leavePlayer,
    updateHost,
    newHost,
    addChatting,
    updatePlayerStatus,
    updateSetting,
  } = useRoomStore.getState();

  console.log(payload);

  switch (response.eventType) {
    // 참가자 입장
    case "PLAYER_JOINED":
      joinPlayer(
        {
          id: payload.userId,
          name: payload.nickname,
          isHost: payload.role === "HOST",
          status: "WAITING",
        },
        payload.currentPlayers
      );
      addChatting(
        "system",
        `${payload.nickname}님이 입장하였습니다.`,
        new Date().toISOString()
      );
      break;

    // 참가자 퇴장
    case "PLAYER_LEAVING":
      let leavingUserId: number;
      let leavingNickname: string = "알 수 없는 사용자";

      if (typeof payload === "number") {
        leavingUserId = payload;
        console.log("payload is number:", leavingUserId);
      } else {
        leavingUserId = payload.userId;
        leavingNickname =
          payload.nickname || payload.name || "알 수 없는 사용자";
        console.log("payload.userId:", payload.userId);
        console.log("payload.nickname:", payload.nickname);
        console.log("payload.name:", payload.name);
      }

      // 현재 방의 참가자 목록에서 해당 userId로 닉네임 찾기
      const currentPlayers = useRoomStore.getState().players;
      console.log("currentPlayers:", currentPlayers);

      // userId 타입 변환
      const userIdAsNumber = Number(leavingUserId);
      const userIdAsString = String(leavingUserId);

      let leavingPlayer = currentPlayers.find(
        (player) => player.id === leavingUserId
      );

      // 첫 번째 시도가 실패하면 타입 변환해서 다시 시도
      if (!leavingPlayer) {
        leavingPlayer = currentPlayers.find(
          (player) => player.id === userIdAsNumber
        );
      }
      if (!leavingPlayer) {
        leavingPlayer = currentPlayers.find(
          (player) => String(player.id) === userIdAsString
        );
      }

      console.log("leavingPlayer:", leavingPlayer);
      console.log("leavingUserId type:", typeof leavingUserId);
      console.log("userIdAsNumber:", userIdAsNumber);
      console.log("userIdAsString:", userIdAsString);

      // 닉네임이 아직 설정되지 않았다면 찾은 플레이어의 이름 사용
      if (leavingNickname === "알 수 없는 사용자" && leavingPlayer) {
        leavingNickname = leavingPlayer.name;
      }
      console.log("leavingNickname:", leavingNickname);

      // 방장이 나가는 경우
      if (leavingPlayer?.isHost) {
        // 결과 모달이 열리지 않도록 resultOpen을 false로 설정
        const { setResultOpen } = useGameStore.getState();
        setResultOpen(false);

        // 채팅에 시스템 메시지 추가
        addChatting(
          "system",
          `방장 ${leavingNickname}님이 방을 나갔습니다. 게임이 종료됩니다.`,
          new Date().toISOString()
        );

        // 잠시 후 로비로 이동하도록 설정
        setTimeout(() => {
          const { resetRoom } = useRoomStore.getState();
          const { resetProblem } = useProblemStore.getState();
          const { clearGameData } = useGameStore.getState();

          // 모든 상태 초기화
          resetRoom();
          resetProblem();
          clearGameData();

          // 로비로 이동
          window.location.href = "/lobby";
        }, 3000);
      } else {
        // 일반 참가자가 나가는 경우
        // 먼저 닉네임을 저장하고 나서 leavePlayer 호출
        const nicknameToUse = leavingNickname;
        // leavingUserId를 직접 전달하여 타입 일치시킴
        leavePlayer(leavingUserId);

        // 게임 중인 경우 gameStore의 players도 업데이트
        const gameState = useRoomStore.getState().gameState;
        if (gameState === "PLAYING") {
          const { players: gamePlayers } = useGameStore.getState();
          const updatedGamePlayers = gamePlayers.filter(
            (player) => player.id !== leavingUserId
          );
          useGameStore.setState({ players: updatedGamePlayers });
        }

        addChatting(
          "system",
          `${nicknameToUse}님이 방을 나갔습니다.`,
          new Date().toISOString()
        );
      }
      break;

    // 방장이 바뀐 경우 (방장 퇴장, 권한 넘기기)
    case "HOST_CHANGED": {
      if (payload.oldHostId) {
        updateHost(payload.oldHostId, payload.newHostId);
      } else {
        newHost(payload.userId);
      }
      addChatting("system", `방장이 변경되었습니다.`, new Date().toISOString());
      break;
    }
    // 준비 상태 업데이트
    case "ROOM_READY_STATUS_UPDATED":
      updatePlayerStatus(
        payload.participants.map((player: any) => ({
          id: player.userId,
          name: player.nickname,
          isHost: player.role === "HOST",
          status: player.readyState === "READY" ? "READY" : "WAITING",
        }))
      );
      break;

    // 방 설정 변경 알림
    case "ROOM_SETTINGS_CHANGED": {
      updateSetting(payload.maxPlayers, payload.timeLimit);
      addChatting(
        "system",
        `방 설정이 변경되었습니다.`,
        new Date().toISOString()
      );
      break;
    }

    // 방 문제 변경 알림
    case "ROOM_PROBLEM_UPDATED": {
      const problem = payload.problem;
      joinAsPlayer({
        ...problem,
        answer: "",
        createdBy: problem.creator.nickname,
        problemType: problem.source, // 추후 AI 추가 예정
      });
      addChatting("system", `문제가 변경되었습니다.`, new Date().toISOString());
      break;
    }

    // 게임 종료 후 대기방 전환
    case "END_GAME": {
      const problem = payload.problem;
      const { setRoom } = useRoomStore.getState();

      console.log("게임 종료 후 대기방 전환:", payload);
      console.log("problem.answer:", problem?.answer);
      console.log("payload.players:", payload.players);
      console.log("hostId:", payload.hostId);

      // 기존 참가자 목록 가져오기 (백엔드에서 참가자들이 제거될 수 있으므로)
      const currentRoomState = useRoomStore.getState();
      const existingParticipants = currentRoomState.players || [];
      console.log("기존 participants:", existingParticipants);

      // 기존 참가자들의 상태를 업데이트 (방장은 READY, 나머지는 WAITING)
      let participants = existingParticipants.map((player) => ({
        ...player,
        status: player.isHost ? "READY" : "WAITING", // 방장만 READY, 나머지는 WAITING
      }));

      // 만약 기존 참가자 목록이 비어있거나 방장이 없다면 payload에서 가져오기
      if (participants.length === 0 || !participants.some((p) => p.isHost)) {
        console.log("기존 참가자 목록이 없음. payload에서 생성");
        participants = payload.players.map((player: any) => ({
          id: player.userId,
          name: player.nickname,
          isHost: player.role === "HOST",
          status: player.role === "HOST" ? "READY" : "WAITING",
        }));

        // 방장이 여전히 없으면 현재 사용자가 방장인 경우 추가
        const hostExists = participants.some(
          (player) => player.id === payload.hostId
        );
        if (!hostExists) {
          const currentUserId = useUserStore.getState().userId;
          const currentUserName = useUserStore.getState().userName;

          if (currentUserId === payload.hostId) {
            participants.push({
              id: payload.hostId,
              name: currentUserName,
              isHost: true,
              status: "READY",
            });
          }
        }
      }

      console.log("최종 participants:", participants);

      // 방 정보 업데이트 (참가자 정보 포함)
      setRoom({
        roomId: payload.roomId,
        gameState: "WAITING", // 강제로 WAITING 상태로 설정
        maxPlayers: payload.maxPlayers,
        numPlayers: payload.currentPlayers,
        hostId: payload.hostId,
        participants: participants as User[],
        timeLimit: payload.timeLimit,
      });

      // 게임 종료 후에는 정답을 포함하여 문제 정보 직접 설정
      if (problem) {
        useProblemStore.setState({
          problemId: problem.problemId,
          title: problem.title,
          content: problem.content,
          answer: problem.answer || "", // 정답 포함
          difficulty: problem.difficulty,
          genres: problem.genres || [],
          creator: {
            id: problem.creator?.id || 0,
            nickname: problem.creator?.nickname || "",
          },
          problemType: problem.source || "ORIGINAL",
        });

        console.log("정답 설정 완료:", problem.answer);
      }

      break;
    }
  }
}

// 방 내부 정보 WS 수신
// /topic/games/${roomId}
export function onRoom(response: WebsocketResponse) {
  console.log("Room Msg: ", response.eventType);

  const payload = response.payload;
  const updateRoomStatus = useRoomStore.getState().updateRoomStatus;
  const addChatting = useRoomStore.getState().addChatting;
  const openAnswer = useProblemStore.getState().openAnswer;
  const { gameStart, gameOver, addInteraction, nextTurn } =
    useGameStore.getState();
  const myId = useUserStore.getState().userId;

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
          // FE에서는 '남은 시도 수'(3→0 차감) 방식으로 저장
          answerAttempts: 3, // 초기값 3 (정답 제출 가능 횟수)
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

// Chatting에서 WS 수신
// /topic/games/${roomId}/chat
export function onChat(response: WebsocketResponse) {
  console.log("Chatting Msg: ", response.eventType);

  const payload = response.payload;
  const playerList = useGameStore.getState().players;
  const addChatting = useRoomStore.getState().addChatting;
  const addInteraction = useGameStore.getState().addInteraction;
  const nextTurn = useGameStore.getState().nextTurn;
  const myId = useUserStore.getState().userId;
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
        addChatting(payload.nickname, payload.message, payload.timestamp);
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
    case "QUESTION": {
      console.log("QUESTION 이벤트 수신됨:", payload);
      // 모든 참가자의 질문 횟수 차감 동기화
      const currentRemainingQuestions =
        useGameStore.getState().remainingQuestions;
      if (currentRemainingQuestions > 0) {
        useGameStore
          .getState()
          .updateRemainingQuestions(currentRemainingQuestions - 1);
        console.log(
          "질문 수신 - 모든 참가자 remainingQuestions 동기화:",
          currentRemainingQuestions - 1
        );
      }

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
    }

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

      // remainingQuestions 차감은 질문 제출 시점에서 처리 (중복 차감 방지)

      // 히스토리에 질문-답변 추가 (중복 체크는 addHistory 내부에서 처리)
      const { clearCurrentQuestion, addHistory } = useGameStore.getState();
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

        // 정답 시도자에게 턴이 넘어간 후 바로 정답을 currentQuestion으로 설정
        if (nextGuessDto.guess) {
          // 약간의 지연을 두고 정답 설정 (UI 업데이트 후)
          setTimeout(() => {
            addInteraction("GUESS", nextGuessDto.senderId, nextGuessDto.guess);
          }, 50);
        }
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
    case "RESPOND_GUESS": {
      addChatting(
        playerList.find((player) => player.id === payload.questionerId)?.name ??
          "Unknown",
        `${payload.question} - ${displayJudge(payload.answer)}`,
        new Date().toISOString()
      );

      // currentQuestion을 정리하여 정답 제출자의 UI 상태 업데이트
      const { clearCurrentQuestion, addHistory } = useGameStore.getState();

      // 히스토리에 정답-판정 추가
      addHistory(
        "GUESS",
        payload.questionerId ?? -1,
        payload.question ?? "(정답 없음)",
        payload.answer ?? "UNKNOWN"
      );

      // 현재 질문 정리 - 이것이 정답 제출자 및 다른 참가자들의 UI 상태를 업데이트함
      clearCurrentQuestion();

      console.log("RESPOND_GUESS 처리 완료:", {
        currentState: useGameStore.getState(),
        clearedCurrentQuestion: true,
      });

      break;
    }
  }
}

// History에서 WS 수신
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

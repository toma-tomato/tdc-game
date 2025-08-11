import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import InputThrowButtonGroup from "../buttons/InputThrowButtonGroup";
import { Textarea } from "@/components/ui/textarea";
import { useState, useMemo, useCallback, useEffect } from "react";
import useProblemStore from "@/stores/problemStore";
import { TimerLeft } from "../timer/Timer";
import useRoomStore from "@/stores/roomStore";
import useGameStore from "@/stores/gameStore";
import useUserStore from "@/stores/userStore";
import { sendTurnOver } from "@/websocket/sender";

const InGamePlayerInput = () => {
  const roomId = useRoomStore((s) => s.roomId);
  const ProblemContent = useProblemStore((state) => state.content);
  const [contentInput, setContentInput] = useState("");
  const [forceUpdate, setForceUpdate] = useState(0); // 강제 업데이트를 위한 상태

  // 게임 상태를 하나의 selector로 가져오기 (re-rendering 문제 해결)
  // 전체 게임 상태를 구독하여 변경사항을 확실히 감지
  const storeState = useGameStore((state) => state);
  const currentPlayer = storeState.currentPlayer;
  const currentQuestion = storeState.currentQuestion;
  const lastTurnChange = storeState.lastTurnChange; // 턴 변경 감지용
  
  // 추가적인 디버깅을 위해 개별 상태도 구독
  const currentPlayerName = useGameStore((state) => state.currentPlayer?.name);
  const currentQuestionContent = useGameStore((state) => state.currentQuestion?.content);
  const currentQuestionStatus = useGameStore((state) => state.currentQuestion?.status);
  const myName = useUserStore((state) => state.userName);
  const players = useGameStore((state) => state.players);
  
  // 현재 플레이어가 턴 당사자인지 확인
  const isMyTurn = currentPlayer?.name === myName;
  
  // 내가 방장인지 확인
  const isHost = players.find(p => p.name === myName)?.isHost || false;
  
  // 타이머 동기화를 위한 key 상태
  const [timerKey, setTimerKey] = useState(Date.now());

  // 강제 업데이트를 위한 useEffect (빈도 줄임)
  useEffect(() => {
    const interval = setInterval(() => {
      setForceUpdate(prev => prev + 1);
    }, 5000); // 5초마다 강제 업데이트 (빈도 줄임)
    
    return () => clearInterval(interval);
  }, []);

  // 디버깅용 콘솔 출력
  console.log("InGamePlayerInput Debug:", {
    forceUpdate, // 강제 업데이트 카운터
    lastTurnChange, // 턴 변경 타임스탬프
    currentPlayer: currentPlayer?.name,
    currentPlayerName, // 개별 구독 값
    myName,
    isMyTurn,
    isHost, // 방장 여부
    currentQuestion: currentQuestion,
    currentQuestionContent, // 개별 구독 값
    currentQuestionStatus, // 개별 구독 값
    currentQuestionUsername: currentQuestion?.username,
  });

  // currentQuestion 상태 변경 감지 (타이머 동기화용)
  useEffect(() => {
    console.log("InGamePlayerInput - currentQuestion 상태 변경:", {
      hasQuestion: !!currentQuestion,
      questionStatus: currentQuestion?.status,
      questionUsername: currentQuestion?.username
    });
    setTimerKey(Date.now()); // 질문 상태 변경시 타이머 리셋
  }, [currentQuestion?.status, currentQuestion?.username]);
  
  // 상태 변경 모니터링을 위한 useEffect 추가
  useEffect(() => {
    console.log("InGamePlayerInput State Changed:", {
      forceUpdate, // 강제 업데이트 카운터
      currentPlayer: currentPlayer?.name,
      currentPlayerName,
      isMyTurn,
      currentQuestion: currentQuestion?.content,
      currentQuestionContent,
      currentQuestionStatus,
    });
  }, [forceUpdate, currentPlayer, currentPlayerName, isMyTurn, currentQuestion, currentQuestionContent, currentQuestionStatus]);

  // 게임 상태에 따른 메시지와 타이머 표시 로직
  const getGameStatusInfo = () => {
    console.log("getGameStatusInfo Debug:", {
      isMyTurn,
      currentQuestion: currentQuestion,
      currentQuestionStatus: currentQuestion?.status,
      currentQuestionUsername: currentQuestion?.username,
    });

    if (isMyTurn && !currentQuestion) {
      // 내 턴이고 질문이 없는 경우 - 질문 입력 모드
      return {
        message: "질문을 입력해주세요!",
        showTimer: true,
        gameState: "question" as const,
        inputMode: "question" as const,
      };
    } else if (isMyTurn && currentQuestion && currentQuestion.status === "PENDING") {
      // 내 턴이고 내 질문에 대한 응답을 기다리는 경우 (20초)
      return {
        message: "내 질문에 대한 응답을 기다리는 중...",
        showTimer: true,
        gameState: "answer" as const, // 방장이 답변하는 시간이므로 20초
        inputMode: "none" as const,
      };
    } else if (!isMyTurn && !currentQuestion) {
      // 질문이 없는 경우
      return {
        message: "다른 참가자가 질문하길 기다리는 중입니다...",
        showTimer: true,
        gameState: "waiting" as const,
        inputMode: "none" as const,
      };
    } else if (!isMyTurn && currentQuestion && currentQuestion.status === "PENDING") {
      // 다른 사람의 질문이 있는 경우
      if (isHost) {
        // 방장인 경우 - 질문에 답변
        return {
          message: "질문에 답을 골라보세요",
          showTimer: true,
          gameState: "answer" as const,
          inputMode: "answer" as const,
        };
      } else {
        // 일반 참가자인 경우 - 방장의 응답 대기 (20초)
        return {
          message: "다른 참가자의 질문에 대한 방장의 응답을 기다리는 중...",
          showTimer: true,
          gameState: "answer" as const, // 방장이 답변하는 시간이므로 20초
          inputMode: "none" as const,
        };
      }
    } else {
      // 정답 채점 상태
      return {
        message: "정답이 도착했어요! 정답 여부를 골라주세요!",
        showTimer: true,
        gameState: "judge" as const,
        inputMode: "none" as const,
      };
    }
  };

  const { message, showTimer, gameState, inputMode } = getGameStatusInfo();

  // 타이머 시간 초과 시 자동으로 턴 패스
  const handleTimerComplete = useCallback(() => {
    // 내 턴일 때만 자동 턴 패스 실행
    if (isMyTurn) {
      console.log("타이머 시간 초과 - 자동 턴 패스");
      sendTurnOver(roomId, "TIMEOUT");
    }
  }, [roomId, isMyTurn]);

  // 입력 UI 표시 여부 결정
  const showInputUI = useMemo(() => {
    if (isMyTurn && !currentQuestion) {
      // 내 턴이고 질문이 없는 경우 - 질문 입력 UI 표시
      return true;
    } else if (!isMyTurn && currentQuestion && currentQuestion.status === "PENDING" && isHost) {
      // 방장이고 다른 사람의 질문에 답변하는 경우 - 답변 입력 UI 표시
      return true;
    } else if (!isMyTurn && !currentQuestion) {
      // 내 턴이 아니고 질문이 없는 경우 - 질문 입력 UI 표시 (비활성화됨)
      return true;
    } else if (!isMyTurn && currentQuestion && currentQuestion.status === "PENDING" && !isHost) {
      // 일반 참가자이고 다른 사람의 질문이 있는 경우 - 질문 입력 UI 표시 (미리 작성용)
      return true;
    }
    return false;
  }, [isMyTurn, currentQuestion, isHost]);
  
  // 버튼 활성화 여부 결정
  const isButtonEnabled = useMemo(() => {
    if (isMyTurn && !currentQuestion) {
      // 내 턴이고 질문이 없는 경우 - 활성화
      return true;
    } else if (!isMyTurn && currentQuestion && currentQuestion.status === "PENDING" && isHost) {
      // 방장이고 다른 사람의 질문에 답변하는 경우 - 활성화
      return true;
    }
    return false;
  }, [isMyTurn, currentQuestion, isHost]);

  return (
    <Card className="bg-white rounded-xl border border-white/10 h-full flex flex-col p-6 gap-4">
      <CardHeader className="p-0">
        <CardTitle className="text-pc-title-sm font-semibold text-gray font-ownglyph">
          <Card className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 font-ownglyph">
            {isMyTurn ? "내 차례!" : `${currentPlayer?.name}의 차례`}
          </Card>
        </CardTitle>
      </CardHeader>

      {/* 게임 상태 메시지 */}
      <div className="text-center py-4">
        <div className="text-pc-body-lg text-gray font-medium">
          {message}
        </div>
      </div>

      <CardFooter className="p-0 flex flex-col gap-4">
        {/* 타이머 표시 */}
        {showTimer && (
          <div className="w-full">
            <TimerLeft 
              key={`timer-${timerKey}`}
              gameState={gameState} 
              onComplete={handleTimerComplete} 
            />
          </div>
        )}

        {/* 입력 영역 */}
        {showInputUI && (
          <>
            <Textarea
              placeholder={
                inputMode === "question" 
                  ? "질문을 입력하세요..." 
                  : "질문에 답을 입력하세요..."
              }
              value={contentInput}
              onChange={(e) => setContentInput(e.target.value)}
              className="min-h-[100px] resize-none bg-white/5 backdrop-blur-sm border border-white/10 text-gray placeholder:text-gray/50"
            />
            <InputThrowButtonGroup
              contentInput={contentInput}
              setContentInput={setContentInput}
              isMyTurn={isMyTurn}
              currentQuestion={currentQuestion}
              isButtonEnabled={isButtonEnabled}
            />
          </>
        )}
      </CardFooter>
    </Card>
  );
};

export default InGamePlayerInput;

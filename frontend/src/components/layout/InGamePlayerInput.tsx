import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import InputThrowButtonGroup from "../buttons/InputThrowButtonGroup";
import { Textarea } from "@/components/ui/textarea";
import { useState, useMemo, useCallback } from "react";
import useProblemStore from "@/stores/problemStore";
import { TimerLeft } from "../timer/Timer";
import useRoomStore from "@/stores/roomStore";
import useGameStore from "@/stores/gameStore";
import useUserStore from "@/stores/userStore";
// import { sendTurnOver } from "@/websocket/sender";

const InGamePlayerInput = () => {
  const roomId = useRoomStore((s) => s.roomId);
  const ProblemContent = useProblemStore((state) => state.content);
  const [contentInput, setContentInput] = useState("");

  // 게임 상태 확인
  const currentPlayer = useGameStore((state) => state.currentPlayer);
  const currentQuestion = useGameStore((state) => state.currentQuestion);
  const myName = useUserStore((state) => state.userName);

  // 현재 플레이어가 턴 당사자인지 확인
  const isMyTurn = currentPlayer?.name === myName;

  // 디버깅용 콘솔 출력
  console.log("InGamePlayerInput Debug:", {
    currentPlayer,
    currentQuestion,
    myName,
    isMyTurn,
  });

  // 게임 상태에 따른 메시지와 타이머 표시 로직을 useMemo로 최적화
  const gameStatusInfo = useMemo(() => {
    if (!currentPlayer)
      return {
        message: "게임 대기 중...",
        showTimer: false,
        gameState: "waiting" as const,
      };

    if (isMyTurn) {
      if (!currentQuestion) {
        return {
          message: "내 차례! 질문을 입력해주세요.",
          showTimer: true,
          gameState: "question" as const,
        };
      } else if (currentQuestion.status === "PENDING") {
        return {
          message: "내 질문에 대한 답을 기다리는 중...",
          showTimer: true, // 답변 대기 중에도 타이머 작동 (답변 시간 제한)
          gameState: "answer" as const,
        };
      }
    } else {
      if (!currentQuestion) {
        return {
          message: "다른 참가자가 질문하기를 기다리는 중...",
          showTimer: true,
          gameState: "waiting" as const,
        };
      } else if (currentQuestion.status === "PENDING") {
        if (currentQuestion.username === myName) {
          return {
            message: "나의 정답제출을 판정하는 중...",
            showTimer: true,
            gameState: "judge" as const,
          };
        } else {
          return {
            message: "다른 참가자의 질문에 대한 답변을 기다리는 중...",
            showTimer: true,
            gameState: "answer" as const,
          };
        }
      }
    }

    return {
      message: "게임 진행 중...",
      showTimer: true,
      gameState: "waiting" as const,
    };
  }, [currentPlayer, currentQuestion, isMyTurn, myName]);

  const { message, showTimer, gameState } = gameStatusInfo;

  // onComplete 콜백을 useCallback으로 최적화
  const handleTimerComplete = useCallback(() => {
    // 타이머 완료 시 처리할 로직
  }, []);

  // Timer 컴포넌트를 useMemo로 메모이제이션
  const timerComponent = useMemo(() => {
    if (!showTimer) return null;
    return <TimerLeft gameState={gameState} onComplete={handleTimerComplete} />;
  }, [showTimer, gameState, handleTimerComplete]);

  // const handleComplete = useCallback(() => sendTurnOver(roomId), [roomId]);
  const onChangeContent = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContentInput(event.target.value);
  };

  return (
    <Card className="bg-white rounded-xl border border-white/10 h-full flex flex-col p-6 gap-4">
      <CardHeader className="p-0">
        <Card className="bg-point-200/30 backdrop-blur-sm rounded-lg p-4 border border-white/10">
          <span className="text-pc-body-md text-gray">{ProblemContent}</span>
        </Card>
      </CardHeader>

      {/* 게임 상태 메시지 */}
      <div className="text-center">
        <div className="text-pc-body-sm text-gray/80 mb-2">{message}</div>
        {/* 모든 참가자에게 타이머 표시 (상태에 따라 활성화/비활성화) */}
        {showTimer && timerComponent}
      </div>

      <CardContent className="flex-1 overflow-y-auto p-0">
        <Textarea
          placeholder="Type your message here."
          className="resize-none h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg text-pc-body-md text-gray placeholder:text-gray/50"
          value={contentInput}
          onChange={onChangeContent}
        />
      </CardContent>

      <CardFooter className="p-0">
        <InputThrowButtonGroup
          contentInput={contentInput}
          setContentInput={setContentInput}
        />
      </CardFooter>
    </Card>
  );
};

export default InGamePlayerInput;

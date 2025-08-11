import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import QnAButtonGroup from "../buttons/QnAButtonGroup";
import { TimerLeft } from "../timer/Timer";
import useGameStore from "@/stores/gameStore";
import useRoomStore from "@/stores/roomStore";
import { sendTurnOver } from "@/websocket/sender";
import { useCallback, useEffect, useState } from "react";

const InGamePlayerQuestion = () => {
  // 전체 게임 상태를 구독하여 변경사항을 확실히 감지
  const gameState = useGameStore((state) => state);
  const currentQuestion = gameState.currentQuestion;
  const currentPlayer = gameState.currentPlayer;
  const lastTurnChange = gameState.lastTurnChange; // 턴 변경 감지용
  const roomId = useRoomStore((state) => state.roomId);
  const [forceUpdate, setForceUpdate] = useState(0);
  const [currentPlayerId, setCurrentPlayerId] = useState(currentPlayer?.id);
  const [timerKey, setTimerKey] = useState(Date.now());
  
  // 강제 리렌더링을 위한 useEffect (빈도 줄임)
  useEffect(() => {
    const interval = setInterval(() => {
      setForceUpdate(prev => prev + 1);
    }, 5000); // 5초마다 강제 업데이트 (빈도 줄임)
    
    return () => clearInterval(interval);
  }, []);
  
  // currentPlayer 변경 감지 (타이머 리셋용)
  useEffect(() => {
    if (currentPlayer?.id !== currentPlayerId) {
      console.log("InGamePlayerQuestion - currentPlayer 변경 감지:", {
        이전: currentPlayerId,
        현재: currentPlayer?.id,
        playerName: currentPlayer?.name
      });
      setCurrentPlayerId(currentPlayer?.id);
      setTimerKey(Date.now()); // 턴 변경시 타이머 리셋
    }
  }, [currentPlayer?.id, currentPlayerId]);
  
  // currentQuestion 상태 변경 감지 (질문 제출/응답 시 타이머 리셋)
  useEffect(() => {
    console.log("InGamePlayerQuestion - currentQuestion 상태 변경:", {
      hasQuestion: !!currentQuestion,
      questionStatus: currentQuestion?.status,
      questionUsername: currentQuestion?.username
    });
    setTimerKey(Date.now()); // 질문 상태 변경시 타이머 리셋
  }, [currentQuestion?.status, currentQuestion?.username]);
  
  // 디버깅을 위한 로그
  console.log("InGamePlayerQuestion - 현재 상태:", {
    forceUpdate,
    lastTurnChange, // 턴 변경 타임스탬프
    currentQuestion,
    currentPlayer,
  });

  // 방장의 게임 상태에 따른 메시지와 타이머 표시 로직
  const getHostGameStatusInfo = () => {
    console.log("getHostGameStatusInfo 호출:", {
      currentQuestion,
      currentPlayer,
      currentPlayerName: currentPlayer?.name
    });
    
    if (!currentQuestion) {
      const currentPlayerName = currentPlayer?.name || "알 수 없음";
      return {
        message: `${currentPlayerName}님의 질문을 기다리는 중...`,
        showTimer: true,
        gameState: "waiting" as const,
      };
    } else if (currentQuestion.status === "PENDING") {
      return {
        message: "내 차례! 질문에 답을 골라보세요",
        showTimer: true,
        gameState: "answer" as const,
      };
    } else {
      return {
        message: "정답이 도착했어요! 정답 여부를 골라주세요!",
        showTimer: true,
        gameState: "judge" as const,
      };
    }
  };

  const { message, showTimer, gameState: timerGameState } = getHostGameStatusInfo();

  // 타이머 시간 초과 시 자동으로 턴 패스
  const handleTimerComplete = useCallback(() => {
    console.log("방장 타이머 시간 초과 - 자동 턴 패스");
    sendTurnOver(roomId);
  }, [roomId]);

  return (
    <Card className="bg-white rounded-xl border border-white/10 h-full flex flex-col p-6 gap-4">
      <CardHeader className="p-0">
        <CardTitle className="text-pc-title-sm font-semibold text-gray font-ownglyph">
          <Card className="bg-point-200/30 backdrop-blur-sm rounded-lg p-4 border border-white/10 font-ownglyph text-pc-body-lg">
            {currentQuestion
              ? `${currentQuestion.username}의 질문`
              : `${currentPlayer?.name || "참가자"}의 차례`}
          </Card>
        </CardTitle>
      </CardHeader>

      {/* 방장용 게임 상태 메시지와 타이머 */}
      <div className="text-center">
        <div className="text-pc-body-sm text-gray/80 mb-2">{message}</div>
        {showTimer && (
          <TimerLeft 
            key={`timer-${timerKey}`}
            gameState={timerGameState} 
            onComplete={handleTimerComplete} 
          />
        )}
      </div>

      <CardContent className="flex-1 overflow-y-auto p-0">
        <Card className="bg-white/5 backdrop-blur-sm rounded-lg h-full p-4 border border-white/10">
          <span className="text-pc-body-md text-gray leading-relaxed">
            {currentQuestion
              ? currentQuestion.content
              : "질문이 올 때까지 대기해 주세요."}
          </span>
        </Card>
      </CardContent>

      <CardFooter className="p-0">
        {currentQuestion && <QnAButtonGroup question={currentQuestion} />}
      </CardFooter>
    </Card>
  );
};

export default InGamePlayerQuestion;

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
import { useCallback } from "react";

const InGamePlayerQuestion = () => {
  const currentQuestion = useGameStore((state) => state.currentQuestion);
  const roomId = useRoomStore((state) => state.roomId);

  // 방장의 게임 상태에 따른 메시지와 타이머 표시 로직
  const getHostGameStatusInfo = () => {
    if (!currentQuestion) {
      return {
        message: "참가자의 질문을 기다리는 중...",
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

  const { message, showTimer, gameState } = getHostGameStatusInfo();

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
              : "잠시 뒤 참가자가 질문을 시작합니다!"}
          </Card>
        </CardTitle>
      </CardHeader>

      {/* 방장용 게임 상태 메시지와 타이머 */}
      <div className="text-center">
        <div className="text-pc-body-sm text-gray/80 mb-2">{message}</div>
        {showTimer && <TimerLeft gameState={gameState} onComplete={handleTimerComplete} />}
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

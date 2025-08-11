import { Button } from "@/components/ui/button";
import useRoomStore from "@/stores/roomStore";
import useGameStore from "@/stores/gameStore";
import useUserStore from "@/stores/userStore";
import type { PlayAction } from "@/types/game/game";
import { sendAnswer, sendQuestion, sendTurnOver } from "@/websocket/sender";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";
import { useState, useEffect } from "react";

interface InputThrowButtonGroupProps {
  contentInput: string;
  setContentInput: (value: string) => void;
  isMyTurn: boolean;
  currentQuestion?: any; // currentQuestion 상태 추가
  isButtonEnabled?: boolean; // 버튼 활성화 여부
}

const InputThrowButtonGroup = ({
  contentInput,
  setContentInput,
  isMyTurn,
  currentQuestion,
  isButtonEnabled = true,
}: InputThrowButtonGroupProps) => {
  const roomId = useRoomStore((state) => state.roomId);
  const addInteraction = useGameStore((state) => state.addInteraction);
  const myId = useUserStore((state) => state.userId);
  const gameHistory = useGameStore((state) => state.gameHistory);
  const currentTimer = useGameStore((state) => state.currentTimer);
  
  const [turnStartTime, setTurnStartTime] = useState<number | null>(null);
  const [maxTurnTime] = useState<number>(30);

  useEffect(() => {
    if (currentTimer > 0 && turnStartTime === null) {
      setTurnStartTime(Date.now());
    }
  }, [currentTimer, turnStartTime]);

  // 채팅 추가 시 Logic
  const onAddHistory = (handlerAction: (contentInput: string) => void) => {
    const content = contentInput.trim();
    if (content !== "") {
      setContentInput("");
      handlerAction(content);
    }
  };

  const handleQuestionSubmit = () => {
    const responseTime = turnStartTime ? Math.round((Date.now() - turnStartTime) / 1000) : 0;
    
    // 🎯 질문 제출 추적 (핵심 게임 플레이 지표)
    track("question_asked", {
      question_number: gameHistory.filter(h => h.type === "QUESTION").length + 1,
      question_length: contentInput.trim().length,
      response_time_seconds: responseTime,
      turn_time_limit_seconds: maxTurnTime,
      timestamp: getKoreanTimestamp(),
    });

    onAddHistory((content) => {
      sendQuestion(roomId, content);
      addInteraction("QUESTION", myId, content);
    });
    
    setTurnStartTime(null);
  };

  const handleGuessSubmit = () => {
    // 🎯 정답 제출 추적 (핵심 게임 완주 지표)
    const answerAttempts = gameHistory.filter(h => h.type === "GUESS").length;
    const questionsAsked = gameHistory.filter(h => h.type === "QUESTION").length;

    track("answer_submitted", {
      submission_number: answerAttempts + 1,
      answer_length: contentInput.trim().length,
      submission_timing: "during_question_turn",
      questions_asked_so_far: questionsAsked,
      timestamp: getKoreanTimestamp(),
    });

    onAddHistory((content) => sendAnswer(roomId, content));
  };

  const handleTurnPass = () => {
    // 🎯 질문 턴 패스 추적 (게임 플레이 패턴 분석)
    track("question_turn_passed", {
      pass_type: "manual",
      remaining_time_seconds: currentTimer,
      consecutive_passes: 1,
      timestamp: getKoreanTimestamp(),
    });

    sendTurnOver(roomId, "MANUAL");
    setTurnStartTime(null);
  };

  const buttons: PlayAction[] = [
    {
      buttonLabel: "질문하기",
      onClick: handleQuestionSubmit,
    },
    {
      buttonLabel: "정답 제출",
      onClick: handleGuessSubmit,
    },
    {
      buttonLabel: "차례 넘기기",
      onClick: handleTurnPass,
    },
  ];

  const buttonStyles = [
    "bg-yellow-500/30 border-yellow-400/50 hover:bg-yellow-500/50 hover:border-yellow-400/70 text-black",
    "bg-green-500/30 border-green-400/50 hover:bg-green-500/50 hover:border-green-400/70 text-black",
    "bg-gray-500/30 border-gray-400/50 hover:bg-gray-500/50 hover:border-gray-400/70 text-black",
  ];

  return (
    <div className="flex w-full gap-3" role="group">
      {buttons.map((keys, index) => (
        <Button
          key={index}
          variant="outline"
          className={`flex-1 h-12 text-xl font-ownglyph font-semibold transition-all duration-200 border backdrop-blur-sm ${buttonStyles[index]}`}
          onClick={keys.onClick}
          disabled={
            index === 0 || index === 2 ? !isButtonEnabled : false // 질문하기(index 0), 차례 넘기기(index 2) 버튼만 비활성화
          }
        >
          {keys.buttonLabel}
        </Button>
      ))}
    </div>
  );
};

export default InputThrowButtonGroup;

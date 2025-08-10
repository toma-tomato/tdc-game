import { Progress } from "@/components/ui/progress";
import useGameStore from "@/stores/gameStore";
import useUserStore from "@/stores/userStore";
import React, { useEffect, useRef, useState } from "react";

interface TimerProgressProps {
  duration: number; // 타이머 총 시간 (초로 입력)
  onComplete?: () => void;
}

export const TimerLeft = React.memo(function TimerLeft({ duration, onComplete }: TimerProgressProps) {  const MyName = useUserStore((state) => state.userName);
  const currentPlayerName = useGameStore((state) => state.currentPlayer)?.name;
  const isMyTurn = MyName === currentPlayerName;

  const [progress, setProgress] = useState(100);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (isMyTurn) {
      // 내 턴 시작 → 타이머 진행
      startTimeRef.current = Date.now();

      // 100ms 마다 수행
      timerRef.current = setInterval(() => {
        if (!startTimeRef.current) return;
        const elapsed = Date.now() - startTimeRef.current;
        const percentage = Math.max(100 - (elapsed / (duration * 1000)) * 100, 0); // ms로 연산
        setProgress(percentage);

        if (percentage <= 0) {
          clearInterval(timerRef.current!);
          if (onComplete) onComplete();
        }
      }, 100);
    } else {
      // 내 턴 아님 → 타이머 초기화
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      setProgress(100);
      startTimeRef.current = null;
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isMyTurn, duration, onComplete]);

  return (
    <div className="flex flex-col items-center gap-2">
      <Progress value={progress} className="w-full" />
    </div>
  );
})

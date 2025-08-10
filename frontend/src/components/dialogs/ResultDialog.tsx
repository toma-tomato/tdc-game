import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "../ui/badge";
import { apiClient } from "@/services/api/apiClient";
import useProblemStore from "@/stores/problemStore";
import useRoomStore from "@/stores/roomStore";
import useGameStore from "@/stores/gameStore";
import useUserStore from "@/stores/userStore";

const evaluateProblem = async ({
  problemId, // string (숫자 or uuid)
  totalPlayers,
}: {
  problemId: string;
  totalPlayers: number;
}) => {
  const isMemory = problemId.includes("-");

  const body = isMemory
    ? {
        memoryProblemId: problemId,
        isLike: true,
        totalPlayers,
      }
    : {
        problemId: Number(problemId),
        isLike: true,
      };

  try {
    await apiClient.post("/problems/evaluate", body);
    alert("평가 완료! 감사합니다.");
  } catch (err) {
    console.error("문제 평가 실패:", err);
    alert("평가에 실패했습니다.");
  }
};

const ResultDialog = () => {
  const problemId = useProblemStore((state) => state.problemId);
  const totalPlayers = useRoomStore((state) => state.numPlayers);

  const endReason = useGameStore((state) => state.endReason);
  const winnerName = useGameStore((state) => state.winnerName);
  const answerContent = useGameStore((state) => state.submitted_answer);
  const totalQuestionCount = useGameStore((state) => state.totalQuestionCount);
  const playTime = useGameStore((state) => state.playTime);

  const problemContent = useProblemStore((state) => state.content);
  const problemAnswer = useProblemStore((state) => state.answer);

  const resultOpen = useGameStore((s) => s.resultOpen);
  const setResultOpen = useGameStore((s) => s.setResultOpen);
  const clearGameData = useGameStore((s) => s.clearGameData);
  const updateRoomStatus = useRoomStore((s) => s.updateRoomStatus);
  
  // 현재 사용자 정보
  const userId = useUserStore((s) => s.userId);
  const hostId = useRoomStore((s) => s.hostId);
  const isHost = userId === hostId;

  // Modal이 닫힌 경우 로직
  const handleOpenChange = (open: boolean) => {
    setResultOpen(open);
    if (!open) {
      console.log(isHost ? "방장이 모달을 닫았습니다" : "참가자가 모달을 닫았습니다");
      clearGameData(); // 게임 관련 일시 데이터 초기화
      updateRoomStatus("WAITING"); // 대기방 상태로 전환
    }
  };

  console.log(endReason, winnerName);

  return (
    <Dialog open={resultOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="w-full max-w-lg">
        <DialogHeader>
          <DialogTitle>수사 결과</DialogTitle>
        </DialogHeader>

        <div className="text-center p-4 text-lg font-semibold">
          {endReason === "CORRECT_ANSWER"
            ? "수사 성공!"
            : "수사가 종료되었습니다."}
        </div>

        <div className="flex flex-col items-center space-y-4">
          <div className="justify-between">
            <Badge className="bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-md">
              소요시간: {playTime}
            </Badge>
            <Badge className="bg-gradient-to-r from-green-400 to-green-500 text-white shadow-md">
              시도 턴 수: {totalQuestionCount}턴
            </Badge>
            <Badge className="bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-md">
              정답자: {winnerName !== "" ? winnerName : "없음"}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold">사건 내용</h3>
          <div className="bg-muted rounded-md p-4 text-sm">
            {problemContent}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold">사건의 전말</h3>
          <div className="bg-muted rounded-md p-4 text-sm">{problemAnswer}</div>
        </div>

        <Button
          onClick={() =>
            evaluateProblem({
              problemId: problemId,
              totalPlayers: totalPlayers,
            })
          }
          className="mx-auto"
        >
          👍 이 문제 좋아요
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default ResultDialog;

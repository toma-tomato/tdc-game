import { useState, useEffect, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "../ui/badge";

import PersonSelect from "../selects/PersonSelect";
import TimeSelect from "../selects/TimeSelect";
import ProblemDrawer from "../drawers/ProblemDrawer";

import type { SelectedProblem } from "@/types/problem/problem";
import useProblemStore from "@/stores/problemStore";
import useRoomStore from "@/stores/roomStore";
import { sendChangeProblem, sendChangeSettings } from "@/websocket/sender";

const ChangeRoomDialog = () => {
  // roomStore 정보 스냅샷
  const roomId = useRoomStore((s) => s.roomId);
  const storeMaxPlayers = useRoomStore((s) => s.maxPlayers);
  const storeTimeLimit = useRoomStore((s) => s.timeLimit);

  // problemStore 정보 스냅샷
  const currentProblemId = useProblemStore((s) => s.problemId);
  const currentTitle = useProblemStore((s) => s.title);
  const currentContent = useProblemStore((s) => s.content);
  const currentAnswer = useProblemStore((s) => s.answer);
  const currentDifficulty = useProblemStore((s) => s.difficulty);
  const currentGenres = useProblemStore((s) => s.genres);
  const currentCreatedBy = useProblemStore((s) => s.createdBy);
  const currentProblemType = useProblemStore((s) => s.problemType);

  // 기존 문제 (Store에서 가져오기)
  const originProblem = useMemo<SelectedProblem | null>(() => {
    if (!currentProblemId) return null;
    return {
      problemId: currentProblemId,
      title: currentTitle,
      content: currentContent,
      answer: currentAnswer,
      difficulty: currentDifficulty,
      genres: currentGenres,
      createdBy: currentCreatedBy,
      problemType: currentProblemType,
    };
  }, [
    currentProblemId,
    currentTitle,
    currentContent,
    currentAnswer,
    currentDifficulty,
    currentGenres,
    currentCreatedBy,
    currentProblemType,
  ]);

  // 로컬 임시 상태
  const [selectedProblem, setSelectedProblem] =
    useState<SelectedProblem | null>(originProblem);
  const [maxPlayers, setMaxPlayers] = useState<string>(
    storeMaxPlayers.toString()
  );
  const [timeLimit, setTimeLimit] = useState<string>(storeTimeLimit.toString());
  const [isOpen, setIsOpen] = useState(false);
  const [isProblemChanged, setIsProblemChanged] = useState(false);

  // 버튼 활성화 Boolean
  const isSettingsChanged =
    Number(timeLimit) !== storeTimeLimit ||
    Number(maxPlayers) !== storeMaxPlayers;
  const isUpdateButtonEnabled = isProblemChanged || isSettingsChanged;

  // 난이도 분류
  const difficultyConfig = {
    EASY: { icon: "🌱", label: "쉬움" },
    NORMAL: { icon: "⚡", label: "보통" },
    HARD: { icon: "🔥", label: "어려움" },
  };

  // 기존 문제 정보와 비교하여 변경 여부 판단
  useEffect(() => {
    if (!selectedProblem) {
      setIsProblemChanged(false);
      return;
    }

    // 제목, 내용, 정답, 좋아요 수 비교
    const changed =
      selectedProblem.problemId !== originProblem?.problemId ||
      selectedProblem.title !== originProblem?.title ||
      selectedProblem.content !== originProblem?.content ||
      selectedProblem.answer !== originProblem?.answer ||
      selectedProblem.difficulty !== originProblem?.difficulty ||
      (selectedProblem.genres ?? []).join("|") !==
        (originProblem?.genres ?? []).join("|") ||
      selectedProblem.createdBy !== originProblem?.createdBy ||
      selectedProblem.problemType !== originProblem?.problemType;
    if (isProblemChanged !== changed) setIsProblemChanged(changed);
  }, [selectedProblem, originProblem, isProblemChanged]);

  // ProblemDrawer에서 선택된 사건 정보 받기
  const handleProblemSelect = (problem: SelectedProblem) => {
    setSelectedProblem(problem);
  };

  // 다이얼로그 닫기 및 상태 초기화
  const handleCloseDialog = () => {
    setIsOpen(false);
    setSelectedProblem(originProblem);
    setTimeLimit("");
  };

  // 선택된 사건 초기화
  const handleClearProblem = () => {
    setSelectedProblem(null);
  };

  // 설정 완료 버튼 활성화 조건: 문제 정보가 변경된 경우만

  const handleUpdateRoom = () => {
    if (!selectedProblem) {
      alert("문제 정보를 선택해주세요.");
      return;
    }

    if (isProblemChanged && selectedProblem) {
      sendChangeProblem(
        selectedProblem.problemId!,
        selectedProblem.problemType!
      );
    }

    if (isSettingsChanged) {
      const nextMax = Number(maxPlayers);
      const nextTime = Number(timeLimit);
      sendChangeSettings(
        roomId,
        Number.isFinite(nextMax) ? nextMax : storeMaxPlayers,
        Number.isFinite(nextTime) ? nextTime : storeTimeLimit
      );
    }
    // joinAsHost(selectedProblem);
    handleCloseDialog();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      "맞습니다" 버튼에 props 설정 필요
      <DialogTrigger asChild>
        <Button>사건 파일 변경</Button>
      </DialogTrigger>
      <DialogContent className="w-full max-w-lg">
        <DialogHeader>
          <DialogTitle>파일 정보 변경</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div className="flex gap-2">
            <PersonSelect
              value={maxPlayers.toString()}
              onValueChange={setMaxPlayers}
            />
            <TimeSelect
              value={timeLimit.toString()}
              onValueChange={setTimeLimit}
            />
          </div>
        </div>

        <div className="bg-muted rounded-md p-4 text-sm">
          {selectedProblem ? (
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-base">
                  {selectedProblem.title}
                </h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearProblem}
                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                >
                  ✕
                </Button>
              </div>

              <p className="text-xs text-gray-600 line-clamp-2">
                {selectedProblem.content}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {difficultyConfig[selectedProblem.difficulty].icon}{" "}
                    {difficultyConfig[selectedProblem.difficulty].label}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {selectedProblem.problemType === "ORIGINAL"
                      ? "기존 사건"
                      : "새로운 사건"}
                  </Badge>
                </div>

                {selectedProblem.likes && (
                  <div className="text-xs text-gray-500">
                    👍 {selectedProblem.likes}
                  </div>
                )}
              </div>

              <div className="flex gap-1 flex-wrap">
                {selectedProblem.genres.map((genre, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-xs px-1 py-0"
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-4">
              <p>선택된 사건 정보가 여기에 표시됩니다.</p>
            </div>
          )}
        </div>

        {/* 사건 고르기 버튼 */}
        <ProblemDrawer onProblemSelect={handleProblemSelect} />
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="ghost" onClick={handleCloseDialog}>
            취소
          </Button>
          <Button
            onClick={handleUpdateRoom}
            disabled={!isUpdateButtonEnabled}
            className={
              !isUpdateButtonEnabled ? "opacity-50 cursor-not-allowed" : ""
            }
          >
            설정 완료
            {!isUpdateButtonEnabled && (
              <span className="ml-1 text-xs">
                (문제 또는 설정을 변경하세요)
              </span>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ChangeRoomDialog;

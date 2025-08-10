import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CustomModal from "@/components/ui/custom-modal";

import PersonSelect from "../selects/PersonSelect";
import TimeSelect from "../selects/TimeSelect";
import ProblemSelectionStep from "../problem/ProblemSelectionStep";

import type { Problem } from "@/types/problem/problem";
import { apiClient } from "@/services/api/apiClient";
import { useNavigate } from "react-router-dom";
import useRoomStore from "@/stores/roomStore";

const CreateRoomDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [maxPlayers, setMaxPlayers] = useState<string>("");
  const [timeLimit, setTimeLimit] = useState<string>("");
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const roomId = useRoomStore((state) => state.roomId);
  const [creating, setCreating] = useState(false);

  const totalSteps = 2;

  // 기존 사건 선택 핸들러
  const handleProblemSelect = (problem: Problem) => {
    setSelectedProblem(problem);
    setCurrentStep(totalSteps);
  };

  // 새로운 사건 생성 핸들러
  const handleCustomSubmit = (customData: Problem) => {
    setSelectedProblem(customData);
    setCurrentStep(totalSteps);
  };

  // 다이얼로그 닫기 핸들러
  const handleCloseDialog = () => {
    setIsOpen(false);
    setSelectedProblem(null);
    setMaxPlayers("");
    setTimeLimit("");
    setCurrentStep(1);
  };

  // 다음 단계로 이동
  const handleNextStep = () => {
    if (currentStep === 1 && (!maxPlayers || !timeLimit)) {
      alert("방 설정을 완료해주세요.");
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  // 이전 단계로 이동
  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // 방 생성 핸들러
  const handleCreateRoom = async () => {
    if (!selectedProblem || !maxPlayers || !timeLimit || creating) return;

    setCreating(true);
    try {
      const requestBody = {
        problemId: selectedProblem.problemId,
        maxPlayers: parseInt(maxPlayers),
        timeLimit: parseInt(timeLimit),
      };
      const response = await apiClient.post("/rooms", requestBody);
      const newRoomId = (response as { roomId: number }).roomId;
      useRoomStore.getState().setRoom({
        roomId: newRoomId,
        gameState: "WAITING",
        maxPlayers: parseInt(maxPlayers),
        numPlayers: 1,
        hostId: 0,
        participants: [],
        timeLimit: parseInt(timeLimit),
      });
      navigate(`/room/${newRoomId}`);
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to create room:", error);
      alert("방 생성에 실패했습니다.");
    } finally {
      setCreating(false);
      setCurrentStep(1);
    }
  };

  // 방 생성 버튼 활성화 조건
  const isCreateButtonEnabled =
    selectedProblem && maxPlayers && timeLimit && !creating;

  useEffect(() => {
    if (!isOpen && roomId > 0) {
      useRoomStore.getState().resetRoom();
    }
  }, [roomId, isOpen, navigate]);

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="font-semibold text-lg">방 설정</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">최대 인원</label>
                <PersonSelect
                  value={maxPlayers}
                  onValueChange={setMaxPlayers}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">제한 시간</label>
                <TimeSelect value={timeLimit} onValueChange={setTimeLimit} />
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <ProblemSelectionStep
            onProblemSelect={handleProblemSelect}
            onCustomSubmit={handleCustomSubmit}
            showConfirmButton={true}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Button
        className="bg-point-300 text-white hover:bg-point-500"
        onClick={() => setIsOpen(true)}
      >
        사건 파일 만들기
      </Button>

      <CustomModal
        isOpen={isOpen}
        onClose={handleCloseDialog}
        title="사건 파일 만들기"
        width={1000}
        height="90vh"
        showCancelButton={false}
      >
        {/* 진행률 표시 */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">
                단계 {currentStep} / {totalSteps}
              </span>
              <span className="text-sm text-gray-600">
                {currentStep === 1 ? "방 설정" : "사건 선택"}
              </span>
            </div>
            {currentStep > 1 && (
              <Button variant="outline" size="sm" onClick={handlePrevStep}>
                <ChevronLeft className="w-4 h-4 mr-2" />
                이전
              </Button>
            )}
          </div>
          <Progress value={(currentStep / totalSteps) * 100} className="h-3" />
        </div>

        {/* 단계별 컨텐츠 */}
        <div className="flex-1 min-h-0 overflow-hidden">
          {renderStepContent()}
        </div>

        {/* 하단 버튼들 */}
        <div className="flex justify-end items-center pt-4 border-t">
          <div className="flex gap-3">
            {currentStep < totalSteps ? (
              <Button
                onClick={handleNextStep}
                className="bg-point-300 hover:bg-point-500 text-white"
              >
                다음
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                variant="secondary"
                onClick={handleCreateRoom}
                disabled={!isCreateButtonEnabled}
                className="bg-point-300 hover:bg-point-500 text-white disabled:bg-gray-300 disabled:text-gray-500"
              >
                사건 파일 생성
                {!isCreateButtonEnabled && (
                  <span className="ml-1 text-xs">
                    ({!selectedProblem ? "사건" : !maxPlayers ? "인원" : "시간"}{" "}
                    선택 필요)
                  </span>
                )}
              </Button>
            )}
            <Button
              variant="outline"
              onClick={handleCloseDialog}
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              취소
            </Button>
          </div>
        </div>
      </CustomModal>
    </>
  );
};

export default CreateRoomDialog;

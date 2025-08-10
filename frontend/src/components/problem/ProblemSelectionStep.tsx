import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ExistingProblemList from "./ExistingProblemList";
import ProblemDetail from "./ProblemDetail";
import CustomProblemForm from "./CustomProblemForm";
import type { Problem } from "@/types/problem/problem";
import { apiClient } from "@/services/api/apiClient";

interface ProblemSelectionStepProps {
  onProblemSelect: (problem: Problem) => void;
  onCustomSubmit: (customData: Problem) => void;
  initialSelectedProblem?: Problem | null;
  showConfirmButton?: boolean;
}

const ProblemSelectionStep = ({
  onProblemSelect,
  onCustomSubmit,
  initialSelectedProblem = null,
  showConfirmButton = true,
}: ProblemSelectionStepProps) => {
  const [activeTab, setActiveTab] = useState("ORIGINAL");
  const [problemDetail, setProblemDetail] = useState<Problem | null>(null);

  // 사건 선택 핸들러 - ExistingProblemList에서 problemId를 받아서 Problem을 가져옴
  const handleProblemSelect = async (problemId: string) => {
    try {
      const response = await apiClient.get<Problem>(`/problems/${problemId}`);
      console.log("API 응답:", response);
      setProblemDetail(response);
    } catch (error) {
      console.error("Failed to fetch problem detail:", error);
      setProblemDetail(null);
    }
  };

  // 기존 사건 선택 확인 핸들러
  const handleConfirmExistingSelection = () => {
    if (problemDetail) {
      onProblemSelect(problemDetail);
    }
  };

  // 새로운 사건 생성 핸들러
  const handleCustomSubmit = (customData: Problem) => {
    onCustomSubmit(customData);
  };

  return (
    <div className="space-y-6">
      <h3 className="font-semibold text-lg">사건 선택</h3>
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="h-full flex flex-col"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="ORIGINAL">기존 사건</TabsTrigger>
          <TabsTrigger value="CUSTOM">새로운 사건</TabsTrigger>
        </TabsList>

        {/* 기존 사건 탭 */}
        <TabsContent value="ORIGINAL" className="flex-1 mt-4 overflow-hidden">
          <div className="flex h-full gap-4">
            <div className="flex-1 overflow-y-auto">
              <ExistingProblemList onSelect={handleProblemSelect} />
            </div>
            <div className="flex-1 overflow-y-auto">
              <ProblemDetail
                problem={problemDetail}
                onConfirm={
                  showConfirmButton ? handleConfirmExistingSelection : undefined
                }
              />
            </div>
          </div>
        </TabsContent>

        {/* 새로운 사건 탭 */}
        <TabsContent value="CUSTOM" className="flex-1 pt-4 overflow-y-auto">
          <CustomProblemForm onSubmit={handleCustomSubmit} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProblemSelectionStep;

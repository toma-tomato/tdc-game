import { useState } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

import ExistingProblemList from "../problem/ExistingProblemList";
import ProblemDetail from "../problem/ProblemDetail";
import CustomProblemForm from "../problem/CustomProblemForm";

import type { Problem, SelectedProblem } from "@/types/problem/problem";
import { apiClient } from "@/services/api/apiClient";
import { X } from "lucide-react";

interface ProblemDrawerProps {
  onProblemSelect: (problem: SelectedProblem) => void;
  triggerText?: string;
  triggerVariant?:
    | "default"
    | "outline"
    | "ghost"
    | "destructive"
    | "secondary";
  triggerClassName?: string;
  dialogTitle?: string;
}

const ProblemDrawer = ({
  onProblemSelect,
  triggerText = "사건 선택하기",
  triggerVariant = "outline",
  triggerClassName = "",
  dialogTitle = "사건 선택하기",
}: ProblemDrawerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);

  const handleSelect = async (problemId: string) => {
    console.log("문제 선택됨:", problemId);
    try {
      const data = await apiClient.get<Problem>(`/problems/${problemId}`);
      console.log("API 응답 데이터:", data);
      setSelectedProblem(data);
      console.log("selectedProblem 상태 업데이트됨:", data);
    } catch (err) {
      console.error("문제 상세 조회 실패:", err);
    }
  };

  const handleConfirmExistingSelection = () => {
    if (!selectedProblem) return;
    onProblemSelect({
      ...selectedProblem,
      problemType: "ORIGINAL",
    });
    setIsOpen(false);
    setSelectedProblem(null);
  };

  const handleCustomSubmit = (customData: SelectedProblem) => {
    onProblemSelect(customData);
    setIsOpen(false);
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <Button variant={triggerVariant} className={triggerClassName}>
          {triggerText}
        </Button>
      </DrawerTrigger>
      <DrawerContent className="h-[90%] px-6 py-4">
        <DrawerHeader className="flex flex-row justify-between text-center">
          <DrawerTitle className="text-xl">{dialogTitle}</DrawerTitle>
          <DrawerClose>
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2"
            >
              <X size={50} />
            </Button>
          </DrawerClose>
        </DrawerHeader>

        <Tabs defaultValue="ORIGINAL" className="mt-4 w-full h-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="ORIGINAL">기존 사건</TabsTrigger>
            <TabsTrigger value="CUSTOM">새로운 사건</TabsTrigger>
          </TabsList>

          {/* 기존 사건 탭 */}
          <TabsContent value="ORIGINAL" className="h-full mt-4">
            <div className="flex h-full gap-4">
              <ExistingProblemList onSelect={handleSelect} />
              <ProblemDetail
                problem={selectedProblem}
                onConfirm={handleConfirmExistingSelection}
              />
            </div>
          </TabsContent>

          {/* 새로운 사건 탭 */}
          <TabsContent
            value="CUSTOM"
            className="pt-4 space-y-4 h-full overflow-y-auto"
          >
            <CustomProblemForm onSubmit={handleCustomSubmit} />
          </TabsContent>
        </Tabs>
      </DrawerContent>
    </Drawer>
  );
};

export default ProblemDrawer;

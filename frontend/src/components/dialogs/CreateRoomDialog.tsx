import { useState } from "react";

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

const CreateRoomDialog = () => {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>사건 파일 만들기</Button>
      </DialogTrigger>

      <DialogContent className="w-full max-w-lg">
        <DialogHeader>
          <DialogTitle>파일 정보 입력</DialogTitle>
        </DialogHeader>

        {/* 인원, 제한시간 설정 */}
        <div className="space-y-3">
          <div className="flex gap-2">
            <PersonSelect value={maxPlayers} onValueChange={setMaxPlayers} />
            <TimeSelect value={timeLimit} onValueChange={setTimeLimit} />
          </div>
        </div>

        <div className="bg-muted rounded-md p-4 text-sm">
          선택된 사건 정보가 여기에 표시됩니다.
        </div>

        {/* 사건 고르기 버튼 */}
        <ProblemDrawer onProblemSelect={handleProblemSelect} />

        {/* 취소, 방 생성 - 조건에 안 맞으면 방을 만들 수 없음 */}
        <div className="flex justify-end gap-2 mt-6">
          <Button variant="ghost" onClick={handleCloseDialog}>
            취소
          </Button>
          <Button 
              onClick={handleCreateRoom}
              disabled={!isCreateButtonEnabled}
              className={!isCreateButtonEnabled ? 'opacity-50 cursor-not-allowed' : ''}
            >
              사건 파일 생성
              {!isCreateButtonEnabled && (
                <span className="ml-1 text-xs">
                  ({!selectedProblem ? '사건' : !maxPlayers ? '인원' : '시간'} 선택 필요)
                </span>
              )}
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateRoomDialog;

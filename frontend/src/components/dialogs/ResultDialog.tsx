import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import PersonSelect from "../selects/PersonSelect";
import TimeSelect from "../selects/TimeSelect";
import ProblemDrawer from "../drawers/ProblemDrawer";

interface Result {
  winner: string;
  time: number; //소요 시간 n분
  turn: number; //소요 턴수 m턴
  content: string;
  answer: string;
  isCorrect: boolean;
}

interface ResultProps {
  result: Result;
}

const ResultDialog = ({result}: ResultProps) => {
  const mockAnswer = {
    winner: "Craftor",
    time: 15,
    turn: 25,
    
  }


  return (
    <Dialog>
      <DialogTrigger asChild>
        {/* 추후 이벤트리스너로 처리 예정 */}
        <Button>게임 종료</Button>
      </DialogTrigger>

      <DialogContent className="w-full max-w-lg">
        <DialogHeader>
          <DialogTitle>수사 결과</DialogTitle>
        </DialogHeader>
 
        <div className="p-4 text-sm">
          {result.isCorrect === true ? "정답입니다!" : "틀렸습니다."}
        </div>

        <div className="space-y-3">
          <div className="flex gap-2">
            <PersonSelect />
            <TimeSelect />
          </div>
        </div>

        <div className="bg-muted rounded-md p-4 text-sm">
          선택된 사건 정보가 여기에 표시됩니다.
        </div>

        <ProblemDrawer/>

        <div className="flex justify-end gap-2 mt-4">
          <Button>👍 이 문제 좋아요</Button>
          <Button>닫기</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResultDialog;

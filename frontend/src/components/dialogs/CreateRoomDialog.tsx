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
import QuestionDrawer from "../drawers/QuestionDrawer";

const CreateRoomDialog = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>방 만들기</Button>
      </DialogTrigger>

      <DialogContent className="w-full max-w-lg">
        <DialogHeader>
          <DialogTitle>방 정보 입력</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div className="flex gap-2">
            <PersonSelect />
            <TimeSelect />
          </div>
        </div>

        <div className="bg-muted rounded-md p-4 text-sm">
          선택된 사건 정보가 여기에 표시됩니다.
        </div>

        <QuestionDrawer/>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="ghost">취소</Button>
          <Button>방 생성</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateRoomDialog;

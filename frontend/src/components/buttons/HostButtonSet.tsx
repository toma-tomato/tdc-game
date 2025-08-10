import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { sendGameStart } from "@/websocket/sender";
import useRoomStore from "@/stores/roomStore";
import ChangeRoomSettingDialog from "@/components/dialogs/ChangeRoomSettingDialog";
import ChangeProblemDrawer from "@/components/drawers/ChangeProblemDrawer";
import { Info } from "lucide-react";
import HowToDialog from "@/components/dialogs/HowToDialog";
import { useState } from "react";

const HostButtonSet = () => {
  const roomId = useRoomStore((s) => s.roomId);

  // // 이 함수에서는 게임 시작 Logic이 들어가며, 방 상태를 바꿉니다.
  const onGameStart = () => {
    // API 요청 및 WS
    sendGameStart(roomId);
  };

  const [isHowToOpen, setIsHowToOpen] = useState(false);

  return (
    <Card className="p-6 grid grid-rows-3 gap-8">
      {/* 도움말 버튼 */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 w-8 h-8 p-0 hover:bg-gray-100 rounded-full"
        onClick={() => setIsHowToOpen(true)}
      >
        <Info className="w-4 h-4 text-gray-500" />
      </Button>
      {/* 방 설정 변경 */}
      <ChangeRoomSettingDialog />
      {/* 문제 변경 */}
      <ChangeProblemDrawer />      
      <Button
        variant="outline"
        className="h-full text-[24px] cursor-pointer"
        onClick={onGameStart}
      >
        게임 시작
      </Button>

      {/* 방장용 게임방법 Dialog */}
      <HowToDialog 
        isOpen={isHowToOpen} 
        onOpenChange={setIsHowToOpen} 
        type="host" 
      />
    </Card>
  );
};

export default HostButtonSet;

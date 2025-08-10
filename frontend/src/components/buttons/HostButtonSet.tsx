import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { sendGameStart } from "@/websocket/sender";
import useRoomStore from "@/stores/roomStore";
import ChangeRoomSettingDialog from "@/components/dialogs/ChangeRoomSettingDialog";
import ChangeProblemDrawer from "@/components/drawers/ChangeProblemDrawer";
import { Info } from "lucide-react";
import HowToDialog from "@/components/dialogs/HowToDialog";
import { useState } from "react";
import GameStartInfoDialog from "@/components/dialogs/GameStartInfoDialog";

const HostButtonSet = () => {
  const roomId = useRoomStore((s) => s.roomId);
  const areAllPlayersReady = useRoomStore((s) => s.areAllPlayersReady);

  const [isInfoDialogOpen, setIsInfoDialogOpen] = useState(false);

  // 이 함수에서는 게임 시작 Logic이 들어가며, 방 상태를 바꿉니다.
  const onGameStart = () => {
    // 모든 참가자가 준비 상태인지 확인
    if (!areAllPlayersReady()) {
      setIsInfoDialogOpen(true);
      return;
    }

    // API 요청 및 WS
    sendGameStart(roomId);
  };

  const [isHowToOpen, setIsHowToOpen] = useState(false);

  return (
    <>
      <Card className="p-6 grid grid-rows-[auto_1fr_1fr_1fr] gap-6 relative h-full">
        {/* 도움말 버튼 */}
        <Button
          variant="ghost"
          size="sm"
          className="w-full h-8 p-2 hover:bg-point-200/20 rounded-lg flex items-center justify-start gap-2 font-ownglyph text-sm"
          onClick={() => setIsHowToOpen(true)}
        >
          <Info className="w-4 h-4 text-gray-500 flex-shrink-0" />
          <span className="text-gray-600 leading-none">방장 가이드</span>
        </Button>

        {/* 방 설정 변경 */}
        <ChangeRoomSettingDialog />

        {/* 문제 변경 */}
        <ChangeProblemDrawer />

        {/* 게임 시작 버튼 */}
        <Button
          variant="outline"
          className="h-full text-lg cursor-pointer font-ownglyph text-pc-title-sm font-bold hover:bg-point-200/50"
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

      {/* 게임 시작 안내 Dialog */}
      <GameStartInfoDialog
        isOpen={isInfoDialogOpen}
        onOpenChange={setIsInfoDialogOpen}
        message="준비되지 않은 참가자가 있어 게임을 시작할 수 없습니다."
      />
    </>
  );
};

export default HostButtonSet;

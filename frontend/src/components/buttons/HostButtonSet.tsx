import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { sendGameStart } from "@/websocket/sender";
import useRoomStore from "@/stores/roomStore";
import ChangeRoomSettingDialog from "../dialogs/ChangeRoomSettingDialog";
import ChangeProblemDrawer from "../drawers/ChangeProblemDrawer";

const HostButtonSet = () => {
  const roomId = useRoomStore((s) => s.roomId);
  // // 이 함수에서는 게임 시작 Logic이 들어가며, 방 상태를 바꿉니다.
  const onGameStart = () => {
    // API 요청 및 WS
    sendGameStart(roomId);
  };

  return (
    <Card className="p-6 grid grid-rows-3 gap-8">
      <ChangeRoomSettingDialog />
      <ChangeProblemDrawer />      
      <Button
        variant="outline"
        className="h-full text-[24px] cursor-pointer"
        onClick={onGameStart}
      >
        게임 시작
      </Button>
    </Card>
  );
};

export default HostButtonSet;

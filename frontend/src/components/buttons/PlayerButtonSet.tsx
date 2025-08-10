import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import useRoomStore from "@/stores/roomStore";
import useUserStore from "@/stores/userStore";
import { sendReady } from "@/websocket/sender";
import { useState } from "react";
import { Info } from "lucide-react";
import HowToDialog from "../dialogs/HowToDialog";

const PlayerButtonSet = () => {
  const players = useRoomStore((state) => state.players);
  const myUserId = useUserStore((state) => state.userId);
  const roomId = useRoomStore((state) => state.roomId);

  const isReady =
    players.find((player) => player.id === myUserId)?.status === "READY";

  const onToggleReady = () => {
    console.log("sended");
    sendReady(roomId, !isReady);
  };

  const [isHowToOpen, setIsHowToOpen] = useState(false);

  return (
    <Card className="p-6 grid grid-rows-[auto_1fr_1fr] gap-6 h-full">
      {/* 도움말 버튼 */}
      <Button
        variant="ghost"
        size="sm"
        className="w-full h-8 p-2 hover:bg-gray-100 rounded-lg flex items-center justify-start gap-2"
        onClick={() => setIsHowToOpen(true)}
      >
        <Info className="w-4 h-4 text-gray-500 flex-shrink-0" />
        <span className="text-sm text-gray-600 leading-none">게임 가이드</span>
      </Button>

      {/* 안내 텍스트 */}
      <span className="text-[20px] text-center self-center font-ownglyph">
        모든 플레이어가 준비해야
        <br /> 게임을 시작할 수 있습니다.
      </span>

      {/* 준비 버튼 */}
      <Button
        variant="outline"
        className="h-full text-pc-title-md hover:bg-point-200/50 hover:border-point-200/50 transition-colors duration-200 font-ownglyph font-bold "
        onClick={onToggleReady}
      >
        {isReady ? "준비 취소" : "게임 준비"}
      </Button>

      {/* 참가자용 게임방법 Dialog */}
      <HowToDialog
        isOpen={isHowToOpen}
        onOpenChange={setIsHowToOpen}
        type="player"
      />
    </Card>
  );
};

export default PlayerButtonSet;

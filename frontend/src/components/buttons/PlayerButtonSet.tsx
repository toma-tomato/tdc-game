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
  const myUserId = useUserStore(state => state.userId);
  const roomId = useRoomStore(state => state.roomId);

  const isReady = players.find((player) => player.id === myUserId)?.status === "READY";
  
  const onToggleReady = () => {
    console.log("sended");
    sendReady(roomId, !isReady);
  };

  const [isHowToOpen, setIsHowToOpen] = useState(false);

  return (
    <Card className="p-6 grid grid-rows-2 gap-8">
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 w-8 h-8 p-0 hover:bg-gray-100 rounded-full"
        onClick={() => setIsHowToOpen(true)}
      >
        <Info className="w-4 h-4 text-gray-500" />
      </Button>

      <span className="text-[20px] text-center self-center">
        모든 플레이어가 준비해야 게임을 시작할 수 있습니다.
      </span>
      <Button
        variant="outline"
        className="h-full text-[24px]"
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

import { Card } from "@/components/ui/card";
import type { User } from "@/types/user";
import { Crown } from "lucide-react";
import { CircleCheckBig } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { sendTransferHost } from "@/websocket/sender";

interface PlayerInfoProps {
  user: User;
}

const PlayerInfo = ({ user }: PlayerInfoProps) => {
  const roomId = useRoomStore((s) => s.roomId);
  const myUserId = useUserStore((s) => s.userId);
  const participants = useRoomStore((s) => s.players); // 타입명은 프로젝트에 맞게
  const me = participants.find((p) => p.id === myUserId);

  // Host 판정 및 버튼 활성화 여부 조건 설정
  const isMeHost = !!me?.isHost;
  const disabled = !isMeHost || user.id === myUserId || user.isHost;

  // 방장 넘기기 Logic 작성
  const onTransferRequest = async () => {
    const roomId = 7; // todo; roomId 연결
    const userId = 1; // todo; userId 연결
    sendTransferHost(roomId, userId); // 방장 이양 요청
  };

  // Player의 현 상태에 따른 Icon 표시
  const playerStatusIcon = (user: User) => {
    if (user.name !== "") {
      return (
        <div>
          {user.isHost ? (
            <Crown className="w-5 h-5 text-yellow-500" />
          ) : (
            user.status === "READY" && (
              <CircleCheckBig className="w-5 h-5 text-green-500" />
            )
          )}
        </div>
      );
    } else {
      return <></>;
    }
  };

  return (
    <ContextMenu>
      {/* card part */}
      <ContextMenuTrigger>
        <Card className="p-4 min-h-20 flex flex-row justify-between items-center">
          <span>{user.name}</span>
          <div className="flex items-center gap-2">
            {playerStatusIcon(user)}
          </div>
        </Card>
      </ContextMenuTrigger>
      {/* trigger part */}
      <ContextMenuContent>
        <ContextMenuItem disabled={disabled} onClick={onTransferRequest}>
          방장 넘기기
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
};

export default PlayerInfo;

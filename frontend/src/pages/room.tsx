import WaitingTemplate from "@/templates/WaitingTemplate";
import GameHostTemplate from "@/templates/GameHostTemplate";
import GamePlayerTemplate from "@/templates/GamePlayerTemplate";
import { useEffect, type ReactNode } from "react";
import type { User } from "@/types/user";
import { useParams } from "react-router-dom";
import useRoomStore from "@/stores/roomStore";
import { joinRoom, leaveRoom } from "@/lib/gameWebSocket";
import useWebsocketStore from "@/stores/useWebSocketStore";

const RoomPage = () => {
  const gameState = useRoomStore((state) => state.gameState);
  const players = useRoomStore((state) => state.players);
  const roomSubscription = useWebsocketStore(state => state.subscription);

  const params = useParams();
  const roomId = params.id;

  const currentPlayer: User = players[0];

  useEffect(() => {
    // API 요청 보내기
    // setRoom으로 State 적용
    
    joinRoom(Number(roomId));
    return () => {
      leaveRoom(roomSubscription);
    };
  }, []);

  const templateStatus = (): ReactNode => {
    switch (gameState) {
      case "in_game":
        return currentPlayer.isHost ? (
          <GameHostTemplate />
        ) : (
          <GamePlayerTemplate />
        );
      default:
        return <WaitingTemplate players={players}/>;
    }
  };

  return <div className="max-w-[1440px] mx-auto p-10">{templateStatus()}</div>;
};

export default RoomPage;

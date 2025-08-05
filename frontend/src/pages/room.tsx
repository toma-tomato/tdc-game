import WaitingTemplate from "@/templates/WaitingTemplate";
import GameHostTemplate from "@/templates/GameHostTemplate";
import GamePlayerTemplate from "@/templates/GamePlayerTemplate";
import { useEffect, type ReactNode } from "react";
import type { User } from "@/types/user";
// import { useParams } from "react-router-dom";
import useRoomStore from "@/stores/roomStore";
import { joinRoom, leaveRoom } from "@/websocket/subscription";

const RoomPage = () => {
  const gameState = useRoomStore((state) => state.gameState);
  const players = useRoomStore((state) => state.players);

  // const params = useParams();
  // const roomId = params.id;

  const currentPlayer: User = players[0];

  useEffect(() => {
    // joinRoom(roomId);
    joinRoom(0);
    return () => {
      // leaveRoom(roomId);
      leaveRoom(0);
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
        return <WaitingTemplate players={players} />;
    }
  };

  return <div className="max-w-[1440px] mx-auto p-10">{templateStatus()}</div>;
};

export default RoomPage;

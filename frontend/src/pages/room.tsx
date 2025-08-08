import WaitingTemplate from "@/layouts/WaitingTemplate";
import GameHostTemplate from "@/layouts/GameHostTemplate";
import GamePlayerTemplate from "@/layouts/GamePlayerTemplate";
import { useEffect, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import useRoomStore from "@/stores/roomStore";
import { joinRoom, joinWaitingRoom, leaveRoom } from "@/websocket/subscription";
import useWebsocketStore from "@/stores/useWebSocketStore";
import useUserStore from "@/stores/userStore";
import { sendLeaveRoom } from "@/websocket/sender";

const RoomPage = () => {
  // const players = useRoomStore((state) => state.players);
  const gameState = useRoomStore((state) => state.gameState);
  const hostId = useRoomStore((state) => state.hostId);
  const userId = useUserStore((state) => state.userId);
  const players = useRoomStore(state => state.players);

  const params = useParams();
  const roomId = Number(params.id);

  useEffect(() => {
    joinRoom(roomId);
    joinWaitingRoom(roomId); // 대기방 입장 테스트 -> 추후 원하는 곳으로 옮길 것

    return () => {
      leaveRoom(roomId);
      sendLeaveRoom(roomId);
      useWebsocketStore.getState().setCurrentRoomId(null);
    };
  }, []);

  const templateStatus = (): ReactNode => {
    switch (gameState) {
      case "IN_GAME":
        return hostId === userId ? (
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

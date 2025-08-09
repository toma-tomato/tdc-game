import WaitingTemplate from "@/layouts/WaitingTemplate";
import GameHostTemplate from "@/layouts/GameHostTemplate";
import GamePlayerTemplate from "@/layouts/GamePlayerTemplate";
import { useEffect, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import useRoomStore from "@/stores/roomStore";
import { joinRoom, leaveRoom } from "@/websocket/subscription";
import { mockDataDefaultProblem, mockDataPlayerList } from "@/mockdata";
import useProblemStore from "@/stores/problemStore";
import useWebsocketStore from "@/stores/useWebSocketStore";
import useUserStore from "@/stores/userStore";
import { sendJoinRoom, sendLeaveRoom } from "@/websocket/sender";
import ResultDialog from "@/components/dialogs/ResultDialog";

const RoomPage = () => {
  // const players = useRoomStore((state) => state.players);
  const gameState = useRoomStore((state) => state.gameState);
  const hostId = useRoomStore((state) => state.hostId);
  const userId = useUserStore((state) => state.userId);
  const setRoom = useRoomStore.getState().setRoom;
  const setProblem = useProblemStore.getState().joinAsHost;
  const players = mockDataPlayerList;

  // const params = useParams();
  // const roomId = Number(params.id);
  const roomId = 0;

  useEffect(() => {
    useWebsocketStore.getState().setCurrentRoomId(roomId);
    setRoom({
      roomId: 0,
      gameState: "WAITING",
      maxPlayers: 6,
      numPlayers: 3,
      hostId: 1,
      participants: players.map((player) => ({
        id: player.id,
        name: player.name,
        isHost: player.isHost,
        status: "READY",
      })),
      timeLimit: 15,
    });
    joinRoom(roomId);
    setProblem({
      ...mockDataDefaultProblem,
    });
    return () => {
      leaveRoom(roomId);
      useWebsocketStore.getState().setCurrentRoomId(null);
    };
  }, [client, roomId]);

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

  return (
    <>
      {templateStatus()}
      <ResultDialog />
    </>
  );
};

export default RoomPage;

import { joinLobby, leaveLobby } from "@/websocket/subscription";
import LobbyTemplate from "@/layouts/LobbyTemplate";
import { useEffect } from "react";
import useWebsocketStore from "@/stores/useWebSocketStore";

const LobbyPage = () => {
  const connectionStatus = useWebsocketStore((s) => s.connectionStatus);

  useEffect(() => {
    useWebsocketStore.getState().setCurrentRoomId(null);
  }, []);

  useEffect(() => {
    if (connectionStatus === "connected") {
      // 이미 구독돼 있으면 joinLobby 내부 가드로 무시되도록
      joinLobby();
      return () => {
        leaveLobby();
      };
    }
  }, [connectionStatus]);

  return (
    <div className="max-w-[1440px] mx-auto p-10">
      <LobbyTemplate />
    </div>
  );
};

export default LobbyPage;

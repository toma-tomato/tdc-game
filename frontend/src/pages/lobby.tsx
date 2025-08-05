import { joinLobby, leaveLobby } from "@/websocket/subscription";
import LobbyTemplate from "@/templates/LobbyTemplate";
import { useEffect } from "react";

const LobbyPage = () => {
  useEffect(() => {
    joinLobby();
    return () => {
      leaveLobby();
    };
  }, []);

  return (
    <div className="max-w-[1440px] mx-auto p-10">
      <LobbyTemplate />
    </div>
  );
};

export default LobbyPage;

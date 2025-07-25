import "./styles/App.css";
import GameRoomHeader from "./components/layout/GameRoomHeader";
import GameRoomChatSection from "./components/layout/GameRoomChatSection";
import WaitingProblemInfo from "./components/layout/WaitingProblemInfo";
import PlayerListPanel from "./components/layout/PlayerListPanel";

function App() {
  return (
    <div className="p-3 w-360 g-4 grid gap-4">
      <GameRoomHeader />
      <GameRoomChatSection />
      <WaitingProblemInfo />
      <PlayerListPanel />
    </div>
  );
}

export default App;

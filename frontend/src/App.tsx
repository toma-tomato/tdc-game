import "./styles/App.css";
import GameRoomHeader from "./components/layout/GameRoomHeader";
import GameRoomChatSection from "./components/layout/GameRoomChatSection";

function App() {
  return (
    <div className="p-3 w-360 g-4 grid gap-4">
      <GameRoomHeader />
      <GameRoomChatSection />
    </div>
  );
}

export default App;

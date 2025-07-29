import "./styles/App.css";
import RoomPage from "@/pages/room";
import InGamePlayerInput from "./components/layout/InGamePlayerInput";
import InGameHistory from "./components/layout/InGameHistory";

function App() {
  return (
    <div>
      <RoomPage />
      {/* <InGamePlayerInput /> */}
      <InGameHistory />
    </div>
  );
}

export default App;

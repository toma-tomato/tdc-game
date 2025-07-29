import "./styles/App.css";
import RoomPage from "@/pages/room";
import InGamePlayerQuestion from "./components/layout/InGamePlayerQuestion";
import InGamePlayerAnswer from "./components/layout/InGamePlayerAnswer";

function App() {
  return (
    <div>
      <RoomPage />
      <InGamePlayerQuestion />
      <InGamePlayerAnswer />
    </div>
  );
}

export default App;

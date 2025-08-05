import { Routes, Route } from "react-router-dom";
import "./styles/App.css";
import IndexPage from "./pages";
import RoomPage from "./pages/room";
import LobbyPage from "./pages/lobby";
import { useEffect } from "react";
import { closeConnect, openConnect } from "./websocket/webSocketConnection";

function App() {
  useEffect(() => {
    openConnect();
    return () => {closeConnect()};
  }, []);

  return (
    <Routes>
      <Route path="/" element={<IndexPage />} />
      <Route path="/lobby" element={<LobbyPage />} />
      <Route path="/room/:id" element={<RoomPage />} />
    </Routes>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";
import "./styles/App.css";
import IndexPage from "./pages";
import RoomPage from "./pages/room";

function App() {
  return (
    <Routes>
      <Route path="/" element={<IndexPage />}/>
      <Route path="/room/:id" element={<RoomPage />} />
    </Routes>
  );
}

export default App;

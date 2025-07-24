import { LogOut } from "lucide-react";
import { Link } from "react-router-dom";

const GameRoomHeader = () => {
  return (
    <div
      className="bg-foreground text-background p-3
    h-10 w-full flex justify-between items-center"
    >
      <span>방 제목</span>
      <Link to={"/lobby"}>
        <LogOut size={20} />
      </Link>
    </div>
  );
};

export default GameRoomHeader;

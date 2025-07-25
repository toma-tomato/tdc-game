import { LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";

const GameRoomHeader = () => {
  return (
    <Card
      className="p-3 px-5 h-16 w-full rounded-none
      flex flex-row justify-between items-center"
    >
      <span className="text-[24px]">방 제목</span>
      <Link to={"/lobby"}>
        <LogOut size={20} />
      </Link>
    </Card>
  );
};

export default GameRoomHeader;

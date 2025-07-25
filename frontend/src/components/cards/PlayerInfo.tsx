import { Card } from "@/components/ui/card";
import type { User } from "@/types/user";
import { Crown } from "lucide-react";
import { CircleCheckBig } from "lucide-react";

interface PlayerInfoProps {
  user: User;
}

const PlayerInfo = ({ user }: PlayerInfoProps) => {
  return (
    <Card className="p-4 min-h-20 flex flex-row justify-between items-center">
      <span>{user.name}</span>
      <div className="flex items-center gap-2">
        {user.isHost && (
          <Crown className="w-5 h-5 text-yellow-500" />
        )}
        {user.isReady && (
          <CircleCheckBig className="w-5 h-5 text-green-500" />
        )}
      </div>
    </Card>
  );
};

export default PlayerInfo;

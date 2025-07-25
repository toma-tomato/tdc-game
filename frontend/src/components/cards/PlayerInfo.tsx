import { Card } from "@/components/ui/card";
import type { User } from "@/types/user";
import { Crown } from 'lucide-react';

interface PlayerInfoProps {
  user: User;
}

const PlayerInfo = ({ user }: PlayerInfoProps) => {
  return (
    <Card className="p-4 flex flex-row justify-between">
      <span>{user.name}</span>
      { user.isHost ? <Crown /> : <></>}
    </Card>
  );
};

export default PlayerInfo;

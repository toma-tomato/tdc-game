import { Card } from "@/components/ui/card";
import PlayerInfo from "../cards/PlayerInfo";
import type { User } from "@/types/user";

const PlayerListPanel = () => {
  // 테스트를 위한 임시 유저입니다.
  const mockPlayerList: Array<User> = [
    { id: 1, name: "Craftor", isHost: true, isReady: false },
    { id: 2, name: "Baek_Kim_Chi", isHost: false, isReady: false },
    { id: 3, name: "연화설비", isHost: false, isReady: true },
    { id: 4, name: "김바브", isHost: false, isReady: false },
    { id: 5, name: "SEGAChannel", isHost: false, isReady: true },
    { id: 6, name: "까까미", isHost: false, isReady: false },
  ];

  const maxPlayers: number = 6;
  const paddedList: Array<User> = [
    ...mockPlayerList,
    ...Array(maxPlayers - mockPlayerList.length).fill(null).map((_, index) => ({
      id: -index - 1, // 음수로 임시 고유 id
      name: null,
      isHost: false,
      isReady: false,
    })),
  ];

  return (
    <Card className="p-4 grid grid-flow-row-dense grid-cols-2 auto-rows-auto">
      {paddedList.map((user) => (
        <PlayerInfo key={user.id} user={user} />
      ))}
    </Card>
  );
};

export default PlayerListPanel;

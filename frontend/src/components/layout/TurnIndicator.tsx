import type { User } from "@/types/user";
import { cn } from "@/lib/shadcn/utils";

interface TurnIndicatorProps {
  players: User[];
  currentPlayer: User;
}

export const TurnIndicator = ({
  players,
  currentPlayer,
}: TurnIndicatorProps) => {
  // 방장을 제외한 참가자들만 필터링
  const participants = players.filter((player) => !player.isHost);

  if (participants.length === 0) return null;

  // 현재 턴 플레이어를 기준으로 순서 재정렬
  // 현재 턴 플레이어가 항상 1번이 되도록 정렬
  const currentPlayerIndex = participants.findIndex(
    (player) => player.id === currentPlayer.id
  );
  
  const reorderedParticipants = [
    ...participants.slice(currentPlayerIndex),
    ...participants.slice(0, currentPlayerIndex),
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 max-w-full">
      {reorderedParticipants.map((player, index) => (
        <div
          key={player.id}
          className={cn(
            "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all duration-200 flex-shrink-0",
            player.id === currentPlayer.id
              ? "bg-point-300/20 border-point-300 text-point-300"
              : "bg-gray-50 border-gray-200 text-gray-500"
          )}
        >
          <span className="text-xs font-medium">{index + 1}</span>
          <span className="text-sm font-medium max-w-[80px] truncate">
            {player.name}
          </span>
          {player.id === currentPlayer.id && (
            <div className="w-2 h-2 bg-point-300 rounded-full animate-pulse" />
          )}
        </div>
      ))}
    </div>
  );
};

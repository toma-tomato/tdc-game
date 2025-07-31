import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users } from "lucide-react";
import type { RoomSummary } from "@/types/roomSummary";

interface RoomCardProps {
  room: RoomSummary;
  onClick: (roomId: number) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onClick }) => {
  // [대기중] 상태만 클릭하도록 제어
  const handleClick = () => {
    if (room.gameState === "waiting") {
      onClick(room.id);
    }
  };

  // 난이도 구분
  const difficultyConfig = {
    easy: {
      icon: "🌱",
      color: "bg-green-100 text-green-800",
      label: "🌱 쉬움",
    },
    normal: {
      icon: "⚡",
      color: "bg-yellow-100 text-yellow-800",
      label: "⚡ 보통",
    },
    hard: {
      icon: "🔥",
      color: "bg-orange-100 text-orange-800",
      label: "🔥 어려움",
    },
  };

  // 게임방 상태 구분
  const gameStateConfig = {
    waiting: {
      icon: "🟢",
      color: "bg-blue-100 text-blue-800",
      label: "🟢 대기 중",
    },
    in_game: {
      icon: "🔴",
      color: "bg-red-100 text-red-800",
      label: "🔴 수사 중",
    },
  };

  return (
    <Card
      className="w-full max-w-sm cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105"
      onClick={handleClick}
    >
      <CardHeader>
        {/* 방 번호 */}
        <CardDescription className="flex flex-wrap gap-1 text-xs text-muted-foreground right-2">
          사건번호 #{room.id}
          {/* 방 상태 : 대기 중, 게임 중 */}
        <Badge
          variant="secondary"
          className={gameStateConfig[room.gameState].color}
        >
          {gameStateConfig[room.gameState].label}
        </Badge>
        </CardDescription>

        

        {/* 인원수, 제한시간 표시 */}
        <div className="flex justify-between items-center w-full text-xs text-muted-foreground">
          <div className="flex flex-wrap gap-1">
            <Users className="w-3 h-3" />
            <span className="w-3 h-3">
              {room.currentPlayers}/{room.maxPlayers}명
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            <Clock className="w-3 h-3" />
            <span className="w-3 h-3">{room.timeLimit}분</span>
          </div>
          <Badge
            variant="secondary"
            className={difficultyConfig[room.difficulty].color}
          >
            {difficultyConfig[room.difficulty].label}
          </Badge>

          {/* 장르 표기 -> 배지로 변경 예정 */}
          <Badge variant="secondary">
            {room.problemType === "existing" ? "기존 사건" : "새로운 사건"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        {/* 방제(사건제목) - 나중에 목록에서 가져올 예정 */}
        <div className="bg-muted rounded-md p-3 text-sm font-semibold truncate">
          {room.title}
        </div>

        {/* 장르태그 1~3개 */}
        {room.genres.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {room.genres.slice(0, 3).map((genre, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {genre}
              </Badge>
            ))}
            {room.genres.length > 3 && (
              <Badge variant="outline" className="text-xs">
                + {room.genres.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* 호스트 정보 */}
        <div className="text-xs text-muted-foreground pt-1">
          시니어 탐정: {room.hostName}
        </div>
      </CardContent>
    </Card>
  );
};

export default RoomCard;

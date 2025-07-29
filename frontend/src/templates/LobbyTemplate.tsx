import { ScrollArea } from "@/components/ui/scroll-area";

import RoomCard from "@/components/cards/RoomCard";
import CreateRoomDialog from "@/components/dialogs/CreateRoomDialog";
import logo from "@/assets/logo.png";
import DifficultyFilter from "@/components/filters/DifficultyFilter";
import GenreFilter from "@/components/filters/GenreFilter";
import QuestionFilter from "@/components/filters/QuestionFilter";
import type { Room } from "@/types/room";

  // 테스트용 방 정보
  const mockRooms: Room[] = [
  {
    id: 1,
    title: "비 오는 밤의 살인사건",
    currentPlayers: 3,
    maxPlayers: 6,
    status: "waiting",
    problemType: "existing",
    tags: ["스릴러", "범죄"],
    difficulty: "normal",
    timeLimit: 15,
    hostName: "탐정김",
  },
  {
    id: 2,
    title: "도서관의 비밀",
    currentPlayers: 2,
    maxPlayers: 4,
    status: "waiting",
    problemType: "custom",
    tags: ["미스터리", "판타지"],
    difficulty: "easy",
    timeLimit: 10,
    hostName: "셜록홈즈",
  },
  {
    id: 3,
    title: "사라진 다이아몬드",
    currentPlayers: 4,
    maxPlayers: 4,
    status: "playing",
    problemType: "existing",
    tags: ["추리"],
    difficulty: "hard",
    timeLimit: 15,
    hostName: "명탐정코난",
  },
  {
    id: 4,
    title: "카페의 수상한 손님",
    currentPlayers: 1,
    maxPlayers: 3,
    status: "waiting",
    problemType: "custom",
    tags: ["일상"],
    difficulty: "easy",
    timeLimit: 12,
    hostName: "추리왕",
  },
  {
    id: 5,
    title: "학교 괴담의 진실",
    currentPlayers: 5,
    maxPlayers: 6,
    status: "waiting",
    problemType: "existing",
    tags: ["공포"],
    difficulty: "hard",
    timeLimit: 15,
    hostName: "고스트헌터",
  },
  {
    id: 6,
    title: "회사 기밀 유출 사건",
    currentPlayers: 3,
    maxPlayers: 5,
    status: "playing",
    problemType: "existing",
    tags: ["스릴러"],
    difficulty: "normal",
    timeLimit: 13,
    hostName: "비즈니스탐정",
  },
]

const LobbyTemplate = () => {

  const handleRoomClick = (roomId: number) => {
    console.log(`방 ${roomId}번에 입장 시도`);
    // 실제 방 입장 로직으로 교체 필요
    alert(`${roomId}번 방에 입장합니다.`);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-120px)]">
      {/* 좌측: 방 목록 (3/4 너비) */}
      <div className="lg:col-span-3 bg-white rounded-lg border p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">사건 파일 목록</h2>
          <div className="text-sm text-gray-500">
            총 {mockRooms.length}개의 사건
          </div>
        </div>
        
        <ScrollArea className="h-[calc(100vh-250px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {mockRooms.map(room => (
              <RoomCard 
                key={room.id} 
                room={room} 
                onClick={handleRoomClick}
              />
            ))}
          </div>
        </ScrollArea>
      </div>

        {/* 난이도/장르/문제유형(사건유형) 필터 */}
        <div className="bg-white rounded-lg border p-6 space-y-6">
          <img src={logo}></img>
          <div className="space-y-2">
            <DifficultyFilter />
            <GenreFilter />
            <QuestionFilter />
          </div>
          {/* 방만들기 버튼 */}
          <div className="space-y-2"><CreateRoomDialog /></div>
          
        </div>
      </div>
    </>
  );
};

export default LobbyTemplate;

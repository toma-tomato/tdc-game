import { ScrollArea } from "@/components/ui/scroll-area";

import RoomCard from "@/components/cards/RoomCard";
import CreateRoomDialog from "@/components/dialogs/CreateRoomDialog";
import logo from "@/assets/logo.png";
import DifficultyFilter from "@/components/filters/DifficultyFilter";
import GenreFilter from "@/components/filters/GenreFilter";
import QuestionFilter from "@/components/filters/QuestionFilter";

const LobbyTemplate = () => {
  return (
    <>
      <div className="flex flex-nowrap flex-row items-center gap-2 md:flex-row">
        <div className="w-3/4 border-r pr-4 overflow-y-auto space-y-4">
          <ScrollArea className="w-full h-full rounded-md p-4">
            <div className="flex flex-wrap gap-1">
              {/* 반복시키기 */}
              <RoomCard />
              <RoomCard />
              <RoomCard />
              <RoomCard />
              <RoomCard />
              <RoomCard />
            </div>
          </ScrollArea>
        </div>

        {/* 난이도/장르/문제유형(사건유형) 필터 */}
        <div className="w-1/4 overflow-y-auto flex flex-col items-start gap-4 place-content-start">
          <img src={logo}></img>
          <div className="space-y-2">
            <DifficultyFilter />
            <GenreFilter />
            <QuestionFilter />
          </div>
          {/* 방만들기 버튼 */}
          <CreateRoomDialog />
        </div>
      </div>
    </>
  );
};

export default LobbyTemplate;

import GameRoomHeader from "@/components/layout/GameRoomHeader";
import GameRoomChatSection from "@/components/layout/GameRoomChatSection";
import WaitingProblemInfo from "@/components/layout/WaitingProblemInfo";
import PlayerListPanel from "@/components/layout/PlayerListPanel";
import HostButtonSet from "@/components/buttons/HostButtonSet";
import PlayerButtonSet from "@/components/buttons/PlayerButtonSet";
import type { User } from "@/types/user";

function WaitingTemplate() {
  // UI 테스트를 위한 Mock Player입니다.
  const mockPlayers: Array<User> = [
    // 1. 방장
    {
      id: 1,
      name: "Craftor",
      isHost: true,
      isReady: false,
    },

    // 2. 참가자 (준비 X)
    {
      id: 2,
      name: "Baek_Kim_Chi",
      isHost: false,
      isReady: false,
    },

    // 3. 참가자 (준비 O)
    {
      id: 3,
      name: "연화설비",
      isHost: false,
      isReady: true,
    },
  ];

  const currentPlayer: User = mockPlayers[1];

  return (
    <div className="grid gap-4">
      {/* 상단 고정 헤더 + 하부 (고정 크기 + 상대 크기) */}
      <GameRoomHeader />

      {/* 하단 본 영역 */}
      <div className="grid grid-cols-[1fr_2fr] gap-4">
        {/* 채팅 영역 */}
        <GameRoomChatSection />

        {/* 문제/참가자/버튼 섹션 */}
        <div className="grid grid-rows-[3fr_2fr] gap-4">
          {/* 문제 정보 */}
          <WaitingProblemInfo />

          {/* 참가자 + 버튼 (3:1 비율) */}
          <div className="grid grid-cols-[3fr_2fr] gap-4">
            {/* 참가자 패널 */}
            <PlayerListPanel />

            {/* 버튼 영역 */}
            {currentPlayer.isHost ? (
              <HostButtonSet />
            ) : (
              <PlayerButtonSet isReady={currentPlayer.isReady} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WaitingTemplate;

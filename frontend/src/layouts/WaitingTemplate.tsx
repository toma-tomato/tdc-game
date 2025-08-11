import GameRoomHeader from "@/components/layout/GameRoomHeader";
import GameRoomChatSection from "@/components/layout/GameRoomChatSection";
import WaitingProblemInfo from "@/components/layout/WaitingProblemInfo";
import PlayerListPanel from "@/components/layout/PlayerListPanel";
import HostButtonSet from "@/components/buttons/HostButtonSet";
import PlayerButtonSet from "@/components/buttons/PlayerButtonSet";
import useUserStore from "@/stores/userStore";
import useRoomStore from "@/stores/roomStore";
import HostAcceptDialog from "@/components/dialogs/TransferHostDialog";
import { useEffect } from "react";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";

function WaitingTemplate() {
  const players = useRoomStore((state) => state.players);
  const roomId = useRoomStore((state) => state.roomId);
  const myUserId = useUserStore((state) => state.userId);
  const isHost = players.find((player) => player.id === myUserId)?.isHost ?? false;

  // 🎯 대기방 진입 추적
  useEffect(() => {
    track("game_waiting_room_entered", {
      is_host: isHost,
      current_players_count: players.length,
      problem_selected: true, // 문제가 선택된 상태로 대기방 진입
      room_id: roomId,
      timestamp: getKoreanTimestamp(),
    });
  }, [isHost, players.length, roomId]);

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      {/* 상단 고정 헤더 */}
      <GameRoomHeader />

      {/* 하단 본 영역 - 채팅 영역 높이에 맞춰 고정 */}
      <div className="flex gap-6 px-6 py-3 max-w-[1440px] mx-auto w-full">
        {/* 채팅 영역 - 고정 높이 700px */}
        <div className="w-2/5">
          <GameRoomChatSection isWaiting={true} />
        </div>

        {/* 문제/참가자/버튼 섹션 - 채팅 영역과 같은 높이 */}
        <div className="flex-1 flex flex-col gap-6">
          {/* 문제 정보 */}
          <div className="flex-shrink-0">
            <WaitingProblemInfo isHost={isHost} />
          </div>

          {/* 참가자 + 버튼 (3:2 비율) - 남은 공간을 모두 사용 */}
          <div className="flex-1 flex gap-6 min-h-0">
            {/* 참가자 패널 */}
            <div className="flex-1 flex flex-col">
              <PlayerListPanel />
            </div>

            {/* 버튼 영역 */}
            <div className="w-80 flex flex-col">
              {isHost ? <HostButtonSet /> : <PlayerButtonSet />}
            </div>
          </div>
        </div>
      </div>
      <HostAcceptDialog />
    </div>
  );
}

export default WaitingTemplate;

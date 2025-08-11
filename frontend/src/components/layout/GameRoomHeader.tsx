import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useRoomStore from "@/stores/roomStore";
import useProblemStore from "@/stores/problemStore";
import useUserStore from "@/stores/userStore";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";

const GameRoomHeader = () => {
  const roomTitle = useProblemStore((state) => state.title);
  const leaveRoom = useRoomStore((state) => state.resetRoom);
  const roomId = useRoomStore((state) => state.roomId);
  const gameState = useRoomStore((state) => state.gameState);
  const getRoomStayDuration = useRoomStore((state) => state.getRoomStayDuration);

  // 방장 여부 확인
  const userId = useUserStore((state) => state.userId);
  const hostId = useRoomStore((state) => state.hostId);
  const isHost = userId === hostId;

  const navigate = useNavigate();

  const onLeaveRoom = async () => {
    const stayDurationSeconds = getRoomStayDuration(); // 방에 체류한 시간

    track("room_left", {
      leave_reason: "manual",
      time_in_room_seconds: stayDurationSeconds,
      room_phase: gameState === "WAITING" ? "waiting" : "playing",
      was_host: isHost,
      room_id: roomId,
      timestamp: getKoreanTimestamp(),
    });

    try {
      // 추후 방 나가기 UI 개선 코드 작성 예정
      // await leaveRoomAPI(roomId);
      leaveRoom();
      navigate("/lobby");
    } catch {
      track("room_leave_failed", {
        room_id: roomId,
        error_reason: "navigation_error",
        timestamp: getKoreanTimestamp(),
      });
      alert("방 나가기에 실패하였습니다.");
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-8 pt-3">
        <div className="flex flex-row justify-between items-center">
          <h1 className="text-pc-title-md font-ownglyph font-semibold text-gray">
            {roomTitle}
          </h1>
          <button
            onClick={onLeaveRoom}
            className="p-3 hover:bg-white/10 rounded-xl transition-all duration-200 group bg-white/5 backdrop-blur-sm border border-white/20 hover:border-white/30"
          >
            <LogOut
              size={20}
              className="text-gray group-hover:text-point-300 transition-colors"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameRoomHeader;

import { useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import useRoomStore from "@/stores/roomStore";
import useUserStore from "@/stores/userStore";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";
import { sendLeaveRoom } from "@/websocket/sender";

export default function useLeaveRoom() {
  const navigate = useNavigate();

  const roomId = useRoomStore((s) => s.roomId);
  const gameState = useRoomStore((s) => s.gameState);
  const getRoomStayDuration = useRoomStore((s) => s.getRoomStayDuration);

  const userId = useUserStore((s) => s.userId);
  const hostId = useRoomStore((s) => s.hostId);
  const isHost = userId === hostId;

  // 뒤로가기 연타 막기
  const leavingRef = useRef(false);

  const leave = useCallback(async () => {
    if (leavingRef.current) return;
    leavingRef.current = true;

    const stayDurationSeconds = getRoomStayDuration();

    track("room_left", {
      leave_reason: "manual",
      time_in_room_seconds: stayDurationSeconds,
      room_phase: gameState === "WAITING" ? "waiting" : "playing",
      was_host: isHost,
      room_id: roomId,
      timestamp: getKoreanTimestamp(),
    });

    try {
      // Websocket 발신
      sendLeaveRoom(roomId);
      
      // 웹소켓 구독 해제
      const { leaveRoom: unsubscribeRoom } = await import("@/websocket/subscription");
      unsubscribeRoom(roomId);
      
      navigate("/lobby");
    } catch {
      track("room_leave_failed", {
        room_id: roomId,
        error_reason: "navigation_error",
        timestamp: getKoreanTimestamp(),
      });
      alert("방 나가기에 실패하였습니다.");
    }
  }, [gameState, getRoomStayDuration, isHost, navigate, roomId]);

  return leave;
}

import { Alert, AlertTitle } from "@/components/ui/alert";
import useUserStore from "@/stores/userStore";
import type { ChatLog } from "@/types/chat";

interface ChatItemProps {
  log: ChatLog;
}

const ChatItem = ({ log }: ChatItemProps) => {
  const myName = useUserStore((state) => state.userName);

  // --- 메시지 유형 판별 ---
  const isSystem = log.user === "system";
  const isMine = log.user === myName;

  // --- 시간 포맷(KST) ---
  const ts = log.timestamp.replace(/(\.\d{3})\d+/, "$1");
  const timeStr = new Date(ts).toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Seoul",
  });

  if (isSystem) {
    // 시스템 메시지: 중앙 정렬, 이름/시간 표시 안 함
    return (
      <div className="w-full flex justify-center my-1">
        <Alert className="px-3 py-1 rounded-full mx-auto">
          <AlertTitle className="font-semibold text-xs">
            {log.content}
          </AlertTitle>
        </Alert>
      </div>
    );
  }

  if (isMine) {
    // 내 메시지: 오른쪽 정렬, 시간은 말풍선 '왼쪽'에 붙여 하단 정렬
    return (
      <div className="w-full flex flex-col items-end gap-0.5 my-1">
        <div className="flex items-end justify-end gap-1 max-w-[75%]">
          <span className="text-[10px] leading-none text-muted-foreground select-none pb-1">
            {timeStr}
          </span>
          <Alert className="px-3 py-2 rounded-2xl ml-auto break-words whitespace-pre-wrap">
            <AlertTitle className="font-bold">{log.content}</AlertTitle>
          </Alert>
        </div>
      </div>
    );
  }

  // 타인 메시지: 왼쪽 정렬, 시간은 말풍선 '오른쪽'에 붙여 하단 정렬 + 이름 표시
  return (
    <div className="w-full flex flex-col items-start gap-0.5 my-1">
      <span className="text-[10px] leading-none">{log.user}</span>
      <div className="flex items-end justify-start gap-1 max-w-[75%]">
        <Alert className="px-3 py-2 rounded-2xl mr-auto break-words whitespace-pre-wrap">
          <AlertTitle className="font-bold">{log.content}</AlertTitle>
        </Alert>
        <span className="text-[10px] leading-none text-muted-foreground select-none pb-1">
          {timeStr}
        </span>
      </div>
    </div>
  );
};

export default ChatItem;

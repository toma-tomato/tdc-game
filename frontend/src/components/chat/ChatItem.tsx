import useUserStore from "@/stores/userStore";
import type { ChatLog } from "@/types/chat";
import { Card, CardContent } from "../ui/card";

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

  // 공통 스타일
  const bubbleTextClass =
    "whitespace-pre-wrap break-words min-w-0 " +
    "[overflow-wrap:anywhere] [word-break:break-word]";

  if (isSystem) {
    return (
      <div className="w-full flex justify-center my-1 min-w-0">
        <Card className="py-2 px-3 rounded-full mx-auto min-w-0 shrink max-w-full">
          +{" "}
          <CardContent
            className={`p-0 font-semibold text-xs ${bubbleTextClass} max-w-full`}
          >
            {log.content}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isMine) {
    return (
      <div className="w-full flex flex-col items-end gap-0.5 my-1 min-w-0">
        <div className="flex items-end justify-end gap-1 max-w-[75%] min-w-0">
          <span className="text-[10px] leading-none text-muted-foreground select-none pb-1">
            {timeStr}
          </span>
          <Card className="py-2 px-3 rounded-2xl ml-auto min-w-0 shrink max-w-full">
            <CardContent className={`p-0 ${bubbleTextClass} max-w-full`}>
              {log.content}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-start gap-0.5 my-1 min-w-0">
      <span className="text-[10px] leading-none">{log.user}</span>
      <div className="flex items-end justify-start gap-1 max-w-[75%] min-w-0">
        <Card className="px-3 py-2 rounded-2xl mr-auto min-w-0 shrink max-w-full">
          <CardContent className={`p-0 ${bubbleTextClass} max-w-full`}>
            {log.content}
          </CardContent>
        </Card>
        <span className="text-[10px] leading-none text-muted-foreground select-none pb-1">
          {timeStr}
        </span>
      </div>
    </div>
  );
};

export default ChatItem;

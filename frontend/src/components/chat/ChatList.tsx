import ChatItem from "./ChatItem";
import type { Log } from "@/types/user";
import { ScrollArea } from "../ui/scroll-area";

const ChatList = () => {
  // 사용하는 타입은 user, content 으로 가정
  // 이건 backend 데이터에 따라서 바뀔 예정
  const chatLogs: Array<Log> = [
    { user: "Craftor", content: "안녕하세요!" },
    { user: "Alice", content: "좋은 아침입니다!" },
    { user: "Bob", content: "오늘 회의는 몇 시인가요?" },
    { user: "Charlie", content: "방금 코드를 푸시했습니다." },
    { user: "Dana", content: "점심 메뉴 추천해주세요." },
    { user: "Eve", content: "버그를 수정했어요!" },
    { user: "Craftor", content: "리뷰 완료했습니다." },
    { user: "Grace", content: "새로운 기능 아이디어가 있어요." },
    { user: "Heidi", content: "배포는 오늘 오후입니다." },
    { user: "Ivan", content: "API 응답이 느린 것 같아요." },
    { user: "Judy", content: "문서 정리 완료했습니다." },
    { user: "Craftor", content: "안녕하세요!" },
    { user: "Alice", content: "좋은 아침입니다!" },
    { user: "Bob", content: "오늘 회의는 몇 시인가요?" },
    { user: "Charlie", content: "방금 코드를 푸시했습니다." },
    { user: "Dana", content: "점심 메뉴 추천해주세요." },
    { user: "Eve", content: "버그를 수정했어요!" },
    { user: "Craftor", content: "리뷰 완료했습니다." },
    { user: "Grace", content: "새로운 기능 아이디어가 있어요." },
    { user: "Heidi", content: "배포는 오늘 오후입니다." },
    { user: "Ivan", content: "API 응답이 느린 것 같아요." },
    { user: "Judy", content: "문서 정리 완료했습니다." },
  ];

  return (
    <ScrollArea className="w-full h-full rounded-md p-4">
      <div className="flex flex-col gap-4">
        {chatLogs.map((log) => (
          <ChatItem log={log} />
        ))}
      </div>
    </ScrollArea>
  );
};

export default ChatList;

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ChatList from "../chat/ChatList";
import ChatInputBar from "../chat/ChatInputBar";

interface GameRoomChatSectionProps {
  isWaiting?: boolean;
}

const GameRoomChatSection = ({
  isWaiting = false,
}: GameRoomChatSectionProps) => {
  // 채팅 영역의 높이를 고정하여 전체 페이지 스크롤 방지
  return (
    <Card className="h-[700px] p-4 flex flex-col">
      {!isWaiting && (
        <CardHeader className="bg-muted-foreground h-20 text-background flex items-center flex-shrink-0">
          <CardTitle className="text-[36px] font-bold"></CardTitle>
        </CardHeader>
      )}
      <CardContent className="p-0 flex-1 overflow-y-auto">
        <ChatList />
      </CardContent>
      <CardFooter className="p-0 flex-shrink-0">
        <ChatInputBar />
      </CardFooter>
    </Card>
  );
};

export default GameRoomChatSection;

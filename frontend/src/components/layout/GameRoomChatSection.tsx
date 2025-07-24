import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ChatList from "../chat/ChatList";
import ChatInputBar from "../chat/ChatInputBar";

const GameRoomChatSection = () => {
  // 현재 Component는 임시로 너비와 높이를 고정해 사용하였습니다.
  // 추후 Grid를 통해 조정할 계획입니다.
  return (
    <Card className="h-200 w-1/3 p-4">
      <CardHeader className="bg-muted-foreground text-background h-20 flex items-center p-4">
        <CardTitle className="text-[36px] font-bold">Craftor 차례</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ChatList />
      </CardContent>
      <CardFooter className="p-0">
        <ChatInputBar />
      </CardFooter>
    </Card>
  );
};

export default GameRoomChatSection;

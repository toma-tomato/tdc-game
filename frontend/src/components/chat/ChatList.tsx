import ChatItem from "./ChatItem";
import { ScrollArea } from "../ui/scroll-area";
import useRoomStore from "@/stores/roomStore";

const ChatList = () => {
  const chatLogs = useRoomStore(state => state.chattings);

  return (
    <ScrollArea className="h-full w-full p-4 rounded-md scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
      <div className="flex flex-col gap-4">
        {chatLogs.map((log) => (
          <ChatItem key={log.id} log={log} />
        ))}
      </div>
    </ScrollArea>
  );
};

export default ChatList;

import { Alert, AlertTitle } from "@/components/ui/alert";
import type { Log } from "@/types/user";

interface ChatItemProps {
  log: Log;
}

const ChatItem = ({ log }: ChatItemProps) => {
  const isMine: boolean = log.user === "Craftor";

  return (
    <Alert className={`h-8 items-center p-2 w-fit ${
      isMine ? "ml-auto" : "mr-auto"
    }`}>
      <AlertTitle className="font-bold">{log.content}</AlertTitle>
    </Alert>
  );
};

export default ChatItem;


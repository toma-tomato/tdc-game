import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import InputThrowButtonGroup from "../buttons/InputThrowButtonGroup";
import { Textarea } from "@/components/ui/textarea";
import { useCallback, useState } from "react";
import useProblemStore from "@/stores/problemStore";
import { TimerLeft } from "../timer/Timer";
import useRoomStore from "@/stores/roomStore";
import { sendTurnOver } from "@/websocket/sender";

const InGamePlayerInput = () => {
  const roomId = useRoomStore((s) => s.roomId);
  const ProblemContent = useProblemStore((state) => state.content);
  const [contentInput, setContentInput] = useState("");

  const handleComplete = useCallback(() => sendTurnOver(roomId), [roomId]);
  const onChangeContent = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContentInput(event.target.value);
  };

  return (
    <Card className="h-full flex flex-col p-4 gap-4">
      <CardHeader className="p-0">
        <Card className="text-[20px] p-4">{ProblemContent}</Card>
      </CardHeader>
      <TimerLeft duration={30} onComplete={handleComplete} />
      <CardContent className="flex-1 overflow-y-auto p-0">
        <Textarea
          placeholder="Type your message here."
          className="resize-none h-full"
          value={contentInput}
          onChange={onChangeContent}
        />
      </CardContent>

      <CardFooter className="p-0">
        <InputThrowButtonGroup
          contentInput={contentInput}
          setContentInput={setContentInput}
        />
      </CardFooter>
    </Card>
  );
};

export default InGamePlayerInput;

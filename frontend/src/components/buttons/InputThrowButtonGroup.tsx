import { Button } from "@/components/ui/button";
import useRoomStore from "@/stores/roomStore";
import type { PlayAction } from "@/types/game/game";
import { sendAnswer, sendQuestion, sendTurnOver } from "@/websocket/sender";

interface InputThrowButtonGroupProps {
  contentInput: string;
  setContentInput: (value: string) => void;
}

const InputThrowButtonGroup = ({
  contentInput,
  setContentInput,
}: InputThrowButtonGroupProps) => {
  const roomId = useRoomStore((state) => state.roomId);

  // 채팅 추가 시 Logic
  const onAddHistory = (handlerAction: (contentInput: string) => void) => {
    const content = contentInput.trim();
    if (content !== "") {
      setContentInput("");
      handlerAction(content);
    }
  };

  const buttons: PlayAction[] = [
    {
      buttonLabel: "질문하기",
      onClick: () => onAddHistory((content) => sendQuestion(roomId, content)),
    },
    {
      buttonLabel: "추리하기",
      onClick: () => onAddHistory((content) => sendAnswer(roomId, content)),
    },
    {
      buttonLabel: "차례 넘기기",
      onClick: () => {
        setContentInput("");
        sendTurnOver(roomId);
      },
    },
  ];

  return (
    <div className="flex w-full rounded-md shadow-sm" role="group">
      {buttons.map((keys, index) => (
        <Button
          key={index}
          className="
          flex-1
          first:rounded-r-none
          last:rounded-l-none
          not-first:border-l-0
          not-first:not-last:rounded-none"
          onClick={keys.onClick}
        >
          {keys.buttonLabel}
        </Button>
      ))}
    </div>
  );
};

export default InputThrowButtonGroup;

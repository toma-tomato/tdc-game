import { Button } from "@/components/ui/button";
import useRoomStore from "@/stores/roomStore";
import {
  AnswerStatus,
  type Interaction,
  type PlayAction,
} from "@/types/game/game";
import { sendReply } from "@/websocket/sender";

interface QnAButtonGroupProps {
  question: Interaction;
}

const QnAButtonGroup = ({ question }: QnAButtonGroupProps) => {
  const roomId = useRoomStore((state) => state.roomId);

  const isDisabled =
    !question ||
    question.content.trim() === "" ||
    question.status !== AnswerStatus.PENDING;

  const buttons: PlayAction[] = [
    {
      buttonLabel: "예",
      onClick: () => {
        if (!isDisabled)
          sendReply(
            roomId,
            question.id,
            question.content,
            AnswerStatus.CORRECT
          );
      },
    },
    {
      buttonLabel: "아니오",
      onClick: () => {
        if (!isDisabled)
          sendReply(
            roomId,
            question.id,
            question.content,
            AnswerStatus.INCORRECT
          );
      },
    },
    {
      buttonLabel: "상관없음",
      onClick: () => {
        if (!isDisabled)
          sendReply(
            roomId,
            question.id,
            question.content,
            AnswerStatus.IRRELEVANT
          );
      },
    },
  ];

  const buttonStyles = [
    "bg-green-500/30 border-green-400/50 hover:bg-green-500/50 hover:border-green-400/70 text-black",
    "bg-red-500/30 border-red-400/50 hover:bg-red-500/50 hover:border-red-400/70 text-black",
    "bg-yellow-500/30 border-yellow-400/50 hover:bg-yellow-500/50 hover:border-yellow-400/70 text-black",
  ];

  return (
    <div className="flex w-full gap-3" role="group">
      {buttons.map((keys, index) => (
        <Button
          key={index}
          variant="outline"
          className={`flex-1 h-12 text-xl font-ownglyph font-semibold transition-all duration-200 border backdrop-blur-sm ${buttonStyles[index]}`}
          onClick={keys.onClick}
          disabled={isDisabled}
        >
          {keys.buttonLabel}
        </Button>
      ))}
    </div>
  );
};

export default QnAButtonGroup;

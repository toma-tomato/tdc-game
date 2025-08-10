import { Button } from "@/components/ui/button";
import useRoomStore from "@/stores/roomStore";
import {
  AnswerStatus,
  type Interaction,
  type PlayAction,
} from "@/types/game/game";
import { sendJudgement } from "@/websocket/sender";

interface AnswerAssessButtonGroupProps {
  question: Interaction;
}

const AnswerAssessButtonGroup = ({
  question,
}: AnswerAssessButtonGroupProps) => {
  const roomId = useRoomStore((state) => state.roomId);

  const buttons: PlayAction[] = [
    {
      buttonLabel: "맞습니다",
      onClick: () => {
        if (question.status === AnswerStatus.PENDING)
          sendJudgement(
            roomId,
            question.id,
            question.content,
            AnswerStatus.CORRECT
          );
      },
    },
    {
      buttonLabel: "아닙니다",
      onClick: () => {
        if (question.status === AnswerStatus.PENDING)
          sendJudgement(
            roomId,
            question.id,
            question.content,
            AnswerStatus.INCORRECT
          );
      },
    },
  ];

  const buttonStyles = [
    "bg-green-500/30 border-green-400/50 hover:bg-green-500/50 hover:border-green-400/70 text-black",
    "bg-red-500/30 border-red-400/50 hover:bg-red-500/50 hover:border-red-400/70 text-black",
  ];

  return (
    <div className="flex w-full gap-3" role="group">
      {buttons.map((keys, index) => (
        <Button
          key={index}
          variant="outline"
          className={`flex-1 h-12 text-pc-title-lg font-ownglyph font-semibold transition-all duration-200 border backdrop-blur-sm ${buttonStyles[index]}`}
          onClick={keys.onClick}
        >
          {keys.buttonLabel}
        </Button>
      ))}
    </div>
  );
};

export default AnswerAssessButtonGroup;

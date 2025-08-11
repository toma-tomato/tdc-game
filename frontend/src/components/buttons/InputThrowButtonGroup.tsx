import { Button } from "@/components/ui/button";
import useRoomStore from "@/stores/roomStore";
import useGameStore from "@/stores/gameStore";
import useUserStore from "@/stores/userStore";
import type { PlayAction } from "@/types/game/game";
import { sendAnswer, sendQuestion, sendTurnOver } from "@/websocket/sender";

interface InputThrowButtonGroupProps {
  contentInput: string;
  setContentInput: (value: string) => void;
  isMyTurn: boolean;
  currentQuestion?: any; // currentQuestion 상태 추가
  isButtonEnabled?: boolean; // 버튼 활성화 여부
}

const InputThrowButtonGroup = ({
  contentInput,
  setContentInput,
  isMyTurn,
  currentQuestion,
  isButtonEnabled = true,
}: InputThrowButtonGroupProps) => {
  const roomId = useRoomStore((state) => state.roomId);
  const addInteraction = useGameStore((state) => state.addInteraction);
  const myId = useUserStore((state) => state.userId);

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
      onClick: () =>
        onAddHistory((content) => {
          sendQuestion(roomId, content);
          // 질문을 보낸 후 바로 currentQuestion으로 설정
          addInteraction("QUESTION", myId, content);
        }),
    },
    {
      buttonLabel: "정답 제출",
      onClick: () => onAddHistory((content) => sendAnswer(roomId, content)),
    },
    {
      buttonLabel: "차례 넘기기",
      onClick: () => {
        sendTurnOver(roomId);
      },
    },
  ];

  const buttonStyles = [
    "bg-yellow-500/30 border-yellow-400/50 hover:bg-yellow-500/50 hover:border-yellow-400/70 text-black",
    "bg-green-500/30 border-green-400/50 hover:bg-green-500/50 hover:border-green-400/70 text-black",
    "bg-gray-500/30 border-gray-400/50 hover:bg-gray-500/50 hover:border-gray-400/70 text-black",
  ];

  return (
    <div className="flex w-full gap-3" role="group">
      {buttons.map((keys, index) => (
        <Button
          key={index}
          variant="outline"
          className={`flex-1 h-12 text-xl font-ownglyph font-semibold transition-all duration-200 border backdrop-blur-sm ${buttonStyles[index]}`}
          onClick={keys.onClick}
          disabled={
            index === 0 || index === 2 ? !isButtonEnabled : false // 질문하기(index 0), 차례 넘기기(index 2) 버튼만 비활성화
          }
        >
          {keys.buttonLabel}
        </Button>
      ))}
    </div>
  );
};

export default InputThrowButtonGroup;

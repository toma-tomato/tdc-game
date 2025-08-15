import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Textarea } from "../ui/textarea";
import type { PlayAction } from "@/types/game/game";

const SingleGameInputBar = () => {
  const [contentInput, setcontentInput] = useState("");
  const [isComposing, setIsComposing] = useState(false);

  // 질문 제출
  const onAddQuestion = () => {
    if (!contentInput.trim()) return;
    setcontentInput("");
  };

  // 답변 제출
  const onAddAnswer = () => {
    if (!contentInput.trim()) return;
    setcontentInput("");
  };

  const buttons: PlayAction[] = [
    { buttonLabel: "질문하기", onClick: onAddQuestion },
    { buttonLabel: "정답 제출", onClick: onAddAnswer },
  ];

  const buttonStyles = [
    "bg-yellow-500/30 border-yellow-400/50 hover:bg-yellow-500/50 hover:border-yellow-400/70 text-black",
    "bg-green-500/30 border-green-400/50 hover:bg-green-500/50 hover:border-green-400/70 text-black",
  ];

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !isComposing) {
      e.preventDefault();
      onAddQuestion();
    }
  };

  const onCompositionStart = () => setIsComposing(true);
  const onCompositionEnd = () => setIsComposing(false);

  const isDisabled = !contentInput.trim();

  return (
    <div className="flex flex-row gap-3 w-full p-3 border-t border-gray-200">
      {/* 입력창 */}
      <Textarea
        value={contentInput}
        onChange={(e) => setcontentInput(e.target.value)}
        onCompositionStart={onCompositionStart}
        onCompositionEnd={onCompositionEnd}
        onKeyDown={onKeyDown}
        placeholder="질문을 입력하세요..."
        className="flex-1 resize-none min-h-[100px]"
      />

      {/* 버튼 영역 - 세로 배열 */}
      <div className="flex flex-col gap-3">
        {buttons.map((keys, index) => (
          <Button
            key={index}
            variant="outline"
            disabled={isDisabled}
            onClick={keys.onClick}
            className={[
              "flex-1 h-12 text-xl text-gray font-ownglyph font-semibold transition-all duration-200 border backdrop-blur-sm",
              buttonStyles[index],
              isDisabled ? "opacity-50 cursor-not-allowed" : "",
            ].join(" ")}
          >
            {keys.buttonLabel}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SingleGameInputBar;

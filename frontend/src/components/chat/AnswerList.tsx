import { Star, X } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { useEffect, useRef } from "react";
import { Alert, AlertTitle } from "../ui/alert";
import type { AnswerHistory } from "@/services/api/today/answerCheckApi";

interface AnswerListProps {
  answers: AnswerHistory[];
}

// answers를 Props로 받기
const AnswerList = ({ answers }: AnswerListProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // chatLogs가 변경될 때마다 스크롤을 가장 아래로 이동
    if (scrollRef.current) {
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [answers]);

  const messageStyle = (msg: AnswerHistory) => {
    if (msg.score >= 80)
      return {
        icon: <Star className="stroke-yellow-500" strokeWidth={3} />,
        className: "bg-yellow-50 border-yellow-300",
      };
    else
      return {
        icon: <X className="stroke-orange-600" strokeWidth={3} />,
        className: "bg-orange-50 border-orange-300",
      };
  };

  return (
    <ScrollArea className="h-full w-full h-[280px] rounded-md scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 overflow-y-auto">
      <div className="flex flex-col gap-4 min-h-0">
        {answers.map((answer) => (
          <Alert className={`p-4 ${messageStyle(answer)?.className}`}>
            {messageStyle(answer)?.icon}
            <AlertTitle className="text-base leading-relaxed line-clamp-none whitespace-pre-wrap break-words min-w-0 [overflow-wrap:anywhere] [word-break:break-word] col-start-2">
              {answer.userAnswer}
            </AlertTitle>
          </Alert>
        ))}
        <div ref={scrollRef} />
      </div>
    </ScrollArea>
  );
};

export default AnswerList;

import { CircleCheck, CircleMinus, CircleX } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { useEffect, useRef } from "react";
import type { QuestionHistory } from "@/services/api/today/todayProblemApi";
import { Alert, AlertTitle } from "../ui/alert";

interface QuestionListProps {
  questions: QuestionHistory[];
}

// questions를 Props로 받기
const QuestionList = ({ questions }: QuestionListProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // chatLogs가 변경될 때마다 스크롤을 가장 아래로 이동
    if (scrollRef.current) {
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [questions]);

  const messageStyle = (msg: QuestionHistory) => {
    switch (msg.response) {
      case "예":
        return {
          icon: <CircleCheck className="stroke-green-600" />,
          className: "bg-green-50 border-green-300",
        };
      case "아니오":
        return {
          icon: <CircleX className="stroke-red-400" />,
          className: "bg-red-50 border-red-300",
        };
      case "상관없음":
        return {
          icon: <CircleMinus className="stroke-gray-500" />,
          className: "bg-gray-50 border-gray-300",
        };
    }
  };

  return (
    <ScrollArea className="h-full w-full h-[280px] rounded-md scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 overflow-y-auto">
      <div className="flex flex-col gap-4 min-h-0">
        {questions.map((question) => (
          <Alert className={`p-4 ${messageStyle(question)?.className}`}>
            {messageStyle(question)?.icon}
            <AlertTitle className="text-base leading-relaxed line-clamp-none whitespace-pre-wrap break-words min-w-0 [overflow-wrap:anywhere] [word-break:break-word] col-start-2">
              {question.userQuestion}
            </AlertTitle>
          </Alert>
        ))}
        <div ref={scrollRef} />
      </div>
    </ScrollArea>
  );
};

export default QuestionList;

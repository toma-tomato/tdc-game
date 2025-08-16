import SingleGameInputBar from "@/components/chat/SingleGameInputBar";
import TodaySingleGameLog from "@/components/layout/TodaySingleGameLog";
import type { AnswerHistory } from "@/services/api/today/answerCheckApi";
import type { QuestionHistory } from "@/services/api/today/questionApi";
import {
  todayProblem,
  type TodayProblem,
} from "@/services/api/today/todayProblemApi";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useEffect, useState } from "react";
import { toast } from "sonner";

function TodayTemplate() {
  const [questions, setQuestions] = useState<QuestionHistory[]>([]);
  const [answers, setAnswers] = useState<AnswerHistory[]>([]);
  const [problem, setProblem] = useState<TodayProblem | null>(null);

  // Question 추가
  const onAddQuestion = (newItem: QuestionHistory) => {
    setQuestions((prev) => [...prev, newItem]);
  };

  // Answer 추가
  const onAddAnswer = (newItem: AnswerHistory) => {
    setAnswers((prev) => [...prev, newItem]);
  };

  useEffect(() => {
    (async () => {
      try {
        const data = await todayProblem();
        setProblem(data.problem);
        setQuestions(data.questionHistory ?? []);
        setAnswers(data.guessHistory ?? []);
      } catch {
        toast.error("문제 정보를 불러오는 데 실패하였습니다.");
      }
    })();
  }, []);

  return (
    <div className="max-w-[960px] gap-4 mx-auto">
      <div className="h-[248px] flex flex-col justify-center relative z-10">
        <h3 className="text-pc-title-md font-semibold text-gray mb-2 text-center font-ownglyph">
          {problem?.title ?? ""}
        </h3>

        <ScrollArea className="bg-white/5 rounded-lg p-2 border border-white/10 max-w-[600px] mx-auto relative overflow-hidden h-[120px] text-pc-body-sm">
          <p className="text-base text-pc-body-md text-gray-800 text-center leading-relaxed whitespace-pre-wrap break-words relative z-10 tracking-wide">
            {problem?.content ?? ""}
          </p>
        </ScrollArea>
      </div>

      <div className="gap-4">
        {/* problem이 준비된 뒤에만 입력 바 렌더링하여 problemId undefined 방지 */}
        {problem && (
          <SingleGameInputBar
            problemId={problem.problemId}
            onAddQuestion={onAddQuestion}
            onAddAnswer={onAddAnswer}
          />
        )}

        <TodaySingleGameLog questions={questions} answers={answers} />
      </div>
    </div>
  );
}

export default TodayTemplate;

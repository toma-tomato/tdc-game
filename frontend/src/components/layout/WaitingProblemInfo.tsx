import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import useProblemStore from "@/stores/problemStore";
import { useState } from "react";
import { Button } from "../ui/button";
import { Eye, EyeOff } from "lucide-react";

const WaitingProblemInfo = () => {
  const problemContent = useProblemStore((state) => state.content);
  const problemAnswer = useProblemStore((state) => state.answer);

  const [showAnswer, setShowAnswer] = useState(false);

  // 예상 : 기본값 false, 방장 문제 선택 시 참가자 false, 정답 공개 후 true, 방장은 선택 이후 모두 true
  const isNew: boolean = true;
  console.log(isNew);

  const layers: number[] = [1, 2, 3, 4, 5];

  return (
    <>
      <Card className="space-y-4 p-4 max-h-[400px]">
        <Card className="flex items-center justify-center h-full p-4">
          <span className="text-[20px] overflow-y-auto text-center">
            {problemContent}
          </span>
        </Card>
        <Card className="p-4">
          {isNew ? (
            <div className="space-y-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAnswer(!showAnswer)}
                className="flex items-center gap-2"
              >
                {showAnswer ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    정답 숨기기
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    정답 보기
                  </>
                )}
              </Button>

              {showAnswer && (
                <div className="max-h-[300px] overflow-y-auto">
                  <p className="text-[18px] leading-relaxed whitespace-pre-wrap break-words">
                    {problemAnswer}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {layers.map((index) => (
                <Skeleton key={index} className="h-10 w-full rounded-full" />
              ))}
            </div>
          )}
        </Card>
      </Card>
    </>
  );
};

export default WaitingProblemInfo;

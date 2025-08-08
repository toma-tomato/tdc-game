import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import useProblemStore from "@/stores/problemStore";

const WaitingProblemInfo = () => {
  const problemContent = useProblemStore(state => state.content);
  const problemAnswer = useProblemStore(state => state.answer); 

  // 예상 : 기본값 false, 방장 문제 선택 시 참가자 false, 정답 공개 후 true, 방장은 선택 이후 모두 true
  const isNew: boolean = true;

  const layers: number[] = [1, 2, 3, 4, 5];

  return (
    <>
      <Card className="grid grid-flow-col grid-rows-2 p-4 max-h-[400px]">
        <Card className="align-center h-full p-4">
          <span className="align-center text-[20px] overflow-y-auto">{problemContent}</span>
        </Card>
        <Card className="h-full p-4">
          {isNew ? (
            <p className="text-[20px] overflow-y-auto">{problemAnswer}</p>
          ) : (
            <div className="space-y-8">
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

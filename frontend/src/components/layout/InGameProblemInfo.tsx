import { Card } from "@/components/ui/card";
import { ScrollArea } from "../ui/scroll-area";
import useProblemStore from "@/stores/problemStore";

const InGameProblemInfo = () => {
  // 처음 들어왔을 때를 참조해 State를 설정합니다.
  // 예상 : 기본값 false, 방장 문제 선택 시 참가자 false, 정답 공개 후 true, 방장은 선택 이후 모두 true
  const problemContent = useProblemStore(state => state.content);
  const problemAnswer = useProblemStore(state => state.answer);

  return (
    <>
      <Card className="grid grid-flow-col grid-rows-5 p-4">
        <Card className="align-center p-4 font-bold">
          <span className="align-center text-center text-2xl">
            {problemContent}
          </span>
        </Card>
        <Card className="row-span-4 h-full p-4">
          <ScrollArea className="h-full w-full p-2 rounded-md scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
            <span className="text-xl">{problemAnswer}</span>
          </ScrollArea>
        </Card>
      </Card>
    </>
  );
};

export default InGameProblemInfo;

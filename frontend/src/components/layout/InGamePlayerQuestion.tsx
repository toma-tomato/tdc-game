import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import QnAButtonGroup from "../buttons/QnAButtonGroup";
import useGameStore from "@/stores/gameStore";

const InGamePlayerQuestion = () => {
  const currentQuestion = useGameStore((state) => state.currentQuestion);

  return (
    <Card className="bg-white rounded-xl border border-white/10 h-full flex flex-col p-6 gap-4">
      <CardHeader className="p-0">
        <CardTitle className="text-pc-title-sm font-semibold text-gray font-ownglyph">
          <Card className="bg-point-200/30 backdrop-blur-sm rounded-lg p-4 border border-white/10 font-ownglyph text-pc-body-lg">
            {currentQuestion
              ? `${currentQuestion.username}의 질문`
              : "잠시 뒤 참가자가 질문을 시작합니다!"}
          </Card>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-0">
        <Card className="bg-white/5 backdrop-blur-sm rounded-lg h-full p-4 border border-white/10">
          <span className="text-pc-body-md text-gray leading-relaxed">
            {currentQuestion
              ? currentQuestion.content
              : "질문이 올 때까지 대기해 주세요."}
          </span>
        </Card>
      </CardContent>

      <CardFooter className="p-0">
        <QnAButtonGroup question={currentQuestion} />
      </CardFooter>
    </Card>
  );
};

export default InGamePlayerQuestion;

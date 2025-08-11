import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AnswerAssessButtonGroup from "../buttons/AnswerAssessButtonGroup";
import useGameStore from "@/stores/gameStore";

const InGamePlayerAnswer = () => {
  const currentQuestion = useGameStore((state) => state.currentQuestion);

  return (
    <Card className="bg-white rounded-xl border border-white/10 h-full flex flex-col p-6 gap-4">
      <CardHeader className="p-0">
        <CardTitle className="text-pc-title-sm font-semibold text-gray font-ownglyph">
          <Card className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 font-ownglyph">
            {currentQuestion?.username}의 답변
          </Card>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-0">
        <Card className="bg-white/5 backdrop-blur-sm rounded-lg h-full p-4 border border-white/10">
          <span className="text-pc-body-md text-gray leading-relaxed">
            {currentQuestion?.content}
          </span>
        </Card>
      </CardContent>

      <CardFooter className="p-0">
        <AnswerAssessButtonGroup question={currentQuestion} />
      </CardFooter>
    </Card>
  );
};

export default InGamePlayerAnswer;

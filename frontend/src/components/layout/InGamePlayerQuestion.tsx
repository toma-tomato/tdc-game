import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import QnAButtonGroup from "../buttons/QnAButtonGroup";
import type { QnA } from "@/types/game";

const InGamePlayerQuestion = () => {
  // Question에 대한 Sample Data 입니다.
  const QuestionInfo: QnA = {
    id: 1,
    player: "Craftor",
    content: "남자는 어떤 직업을 가지고 있었나요?",
  };



  return (
    <Card className="p-4">
      <CardHeader className="p-0">
        <CardTitle className="text-[24px] font-bold">
          <Card className="p-4">{QuestionInfo.player}의 질문</Card>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 overflow-y-auto">
        <Card className="p-4 text-[16px]">
          <span>{QuestionInfo.content}</span>
        </Card>
      </CardContent>
      <CardFooter className="p-0">
        <QnAButtonGroup />
      </CardFooter>
    </Card>
  );
};

export default InGamePlayerQuestion;

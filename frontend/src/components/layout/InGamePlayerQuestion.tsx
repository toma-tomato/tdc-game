import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import QnAButtonGroup from "../buttons/QnAButtonGroup";
import { mockDataQuestionInfo } from "@/mockdata";

const InGamePlayerQuestion = () => {
  const QuestionInfo = mockDataQuestionInfo;

  return (
    <Card className="h-full flex flex-col p-4 gap-4">
      <CardHeader className="p-0">
        <CardTitle className="text-[24px] font-bold">
          <Card className="p-4">{QuestionInfo.player}의 질문</Card>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-0">
        <Card className="h-full p-4 text-[16px]">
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

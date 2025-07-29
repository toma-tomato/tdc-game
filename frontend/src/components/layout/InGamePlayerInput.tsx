import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import InputThrowButtonGroup from "../buttons/InputThrowButtonGroup";
import { Textarea } from "@/components/ui/textarea"

const InGamePlayerInput = () => {
  return (
    <Card className="p-4 gap-4">
      <CardHeader className="p-0">
        <CardTitle className="text-[24px] font-bold">
          <Card className="p-4">문제 내용</Card>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 overflow-y-auto">
        <Textarea 
          placeholder="Type your message here."
          className="resize-none"
        />
      </CardContent>
      <CardFooter className="p-0">
        <InputThrowButtonGroup />
      </CardFooter>
    </Card>
  );
};

export default InGamePlayerInput;

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

const RoomCard = () => {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardDescription>(방 번호)(난이도)(태그)</CardDescription>
      </CardHeader>
      <CardContent>
        {/* 글자수 많으면 ...으로 요약하는 기능 추가 필요 */}
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <div className="bg-muted rounded-md p-4 text-sm overflow-y-auto">
                제목제목제목제목
              </div>
            </div>
            <div className="grid gap-2">
              <div className="bg-muted rounded-md p-4 text-sm overflow-y-auto">
                내용내용내용내용
              </div>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
};

export default RoomCard;

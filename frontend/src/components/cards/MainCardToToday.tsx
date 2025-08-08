import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";

const MainCardToToday = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="relative">
      {/* 공사중 라벨 */}
      <div className="absolute -top-2 -right-2 z-10">
        <div className="bg-accent text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
          공사중
        </div>
      </div>

      {/* 폴더 탭 효과 */}
      <div className="bg-border h-6 w-20 rounded-t-lg relative mb-0">
        <div className="absolute inset-0 bg-secondary/50 rounded-t-lg"></div>
      </div>

      <div
        className="block cursor-pointer"
        onClick={() => setIsDialogOpen(true)}
      >
        <Card className="w-full min-w-xs text-center border-2 border-border shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer -mt-0 rounded-tl-none transform hover:scale-105 hover:-rotate-0.5">
          <CardHeader>
            <CardTitle>오늘의 사건 의뢰</CardTitle>
            <CardDescription>매일 변경되는 사건을 조사합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
              📮
            </div>
            <p className="text-sm text-gray/70 mt-2">(공사 중)</p>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button
              variant="default"
              className="w-full"
              disabled
              onClick={(e) => e.stopPropagation()}
            >
              📮 의뢰 확인하기
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              🚧 오늘의 사건 의뢰
            </DialogTitle>
            <DialogDescription>
              이 기능은 현재 준비 중입니다. 곧 만나보실 수 있어요! 🔧
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end">
            <Button onClick={() => setIsDialogOpen(false)}>확인</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MainCardToToday;

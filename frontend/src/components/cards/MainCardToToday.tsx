import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import ComingSoonDialog from "../dialogs/ComingSoonDialog";
import { useState } from "react";
<<<<<<< HEAD
=======
import policeLine from "@/assets/policeline.png";
import mail from "@/assets/mail.png";
>>>>>>> 6c5408d (feat(fe): 이모티콘 -> 이미지로 변경 (S13P11A607-273))

const MainCardToToday = () => {
  return (
    <div className="relative group">
      {/* 공사중 라벨 */}
      <div className="absolute -top-2 -right-2 z-10">
        <div className="bg-yellow-400 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
          공사중
        </div>
      </div>

      {/* 폴더 탭 효과 */}
      <div className="bg-border h-6 w-20 rounded-t-lg relative mb-0 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-0.5 group-hover:-translate-y-1 transform pointer-events-none">
        <div className="absolute inset-0 bg-secondary/50 rounded-t-lg"></div>
      </div>

      <div
        className="block cursor-pointer"
        onClick={() => setIsDialogOpen(true)}
      >
        <Card className="w-full min-w-xs text-center border-2 border-border shadow-lg group-hover:shadow-xl transition-all duration-300 cursor-pointer -mt-0 rounded-tl-none transform group-hover:scale-105 group-hover:-rotate-0.5 group-hover:-translate-y-1 relative overflow-hidden gap-3">
          {/* 폴리스 라인들 */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            {/* 왼쪽 대각선 위 폴리스 라인 */}
            <img
              src="/src/assets/policeline.png"
              alt="police line"
              className="absolute top-1 -left-20 w-54 h-12 object-cover transform -rotate-45 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300 filter brightness-110 group-hover:brightness-125"
            />

            {/* 오른쪽 대각선 아래 폴리스 라인 */}
            <img
              src="/src/assets/policeline.png"
              alt="police line"
              className="absolute -bottom-2 -right-15 w-54 h-12 object-cover transform -rotate-60 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-300 filter brightness-110 group-hover:brightness-125"
            />
          </div>

          <CardHeader>
            <CardTitle className="text-pc-title-sm font-ownglyph">
              오늘의 사건 의뢰
            </CardTitle>
            <CardDescription>
              매일 변경되는 사건을 조사해보세요!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center items-center group-hover:scale-110 transition-transform duration-300">
              <img src={mail} alt="mail" className="w-24 h-24 object-cover" />
            </div>
            <p className="text-sm text-gray/70 mt-2 font-ownglyph">(공사 중)</p>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button
              variant="secondary"
              className="w-full text-gray"
              disabled
              onClick={(e) => e.stopPropagation()}
            >
              📮 의뢰 확인하기
            </Button>
          </CardFooter>
        </Card>
      </div>

      <ComingSoonDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="🚧 오늘의 사건 의뢰"
        description="이 기능은 현재 준비 중입니다. 곧 만나보실 수 있어요! 🔧"
      />
    </div>
  );
};

export default MainCardToToday;

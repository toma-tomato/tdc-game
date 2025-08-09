import MainTemplate from "@/layouts/MainTemplate";
import TDCImage from "@/assets/TDC_image.svg";
import { Button } from "@/components/ui/button";
import GoogleLoginButton from "@/components/buttons/GoogleLoginButton";
import ComingSoonDialog from "@/components/dialogs/ComingSoonDialog";
import { useState } from "react";

const IndexPage = () => {
  const [isGuestDialogOpen, setIsGuestDialogOpen] = useState(false);

  const handleGuestStart = () => {
    setIsGuestDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-primary">
      {/* 헤더 섹션 */}
      <div className="text-center py-8 px-4">
        <div className="flex justify-center items-center">
          <img src={TDCImage} alt="TDC" className="w-28 h-28" />
        </div>
        {/* <div className="space-y-2"> */}
        <h1 className="text-gray text-pc-title-lg md:text-6xl font-bold font-ownglyph leading-tight">
          거북 탐정과 사건파일
        </h1>
        <p className="text-gray/80 text-pc-title-sm md:text-2xl font-light font-ownglyph">
          진실을 찾아가는 추리 게임의 세계
        </p>
        {/* </div> */}
      </div>

      {/* 로그인 버튼 섹션 */}
      <div className="max-w-[1440px] mx-auto px-4 pb-12">
        <div className="flex flex-col items-center justify-center">
          <div className="space-y-3 w-full max-w-xs">
            <GoogleLoginButton />

            <Button
              variant="outline"
              onClick={handleGuestStart}
              className="w-full border-gray text-gray hover:bg-gray/10"
            >
              비회원으로 시작하기
            </Button>
          </div>
        </div>
      </div>

      {/* 메인 템플릿 */}
      <div className="max-w-[1440px] mx-auto px-4 pb-8">
        <MainTemplate />
      </div>

      {/* 준비중 Dialog */}
      <ComingSoonDialog
        isOpen={isGuestDialogOpen}
        onOpenChange={setIsGuestDialogOpen}
        title="🚧 비회원 모드"
        description="이 기능은 현재 준비 중입니다. 곧 만나보실 수 있어요! 🔧"
      />
    </div>
  );
};

export default IndexPage;

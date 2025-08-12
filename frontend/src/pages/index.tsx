import MainTemplate from "@/layouts/MainTemplate";
import TDCImage from "@/assets/TDC_image.svg";
import { Button } from "@/components/ui/button";
import GoogleLoginButton from "@/components/buttons/GoogleLoginButton";
import ComingSoonDialog from "@/components/dialogs/ComingSoonDialog";
import { useState } from "react";
import { useAuthStore } from "@/stores/authStore";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { useEffect } from "react";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";

const IndexPage = () => {
  const [isGuestDialogOpen, setIsGuestDialogOpen] = useState(false);
  const { user, accessToken } = useAuthStore();
  const isLoggedIn = !!(user && accessToken);

  useEffect(() => {
    track("page_viewed", {
      page_name: "main",
      previous_page: "unknown",
      view_source: "direct_access",
      is_logged_in: isLoggedIn,
      timestamp: getKoreanTimestamp(),
    });
  }, [isLoggedIn]);

  const handleGuestStart = () => {
    track("guest_mode_attempted", {
      access_method: "main_page_button",
      timestamp: getKoreanTimestamp(),
    });
    
    setIsGuestDialogOpen(true);
  };

  // 타이핑할 텍스트 (전체 환영 메시지)
  const welcomeText = `어서와요, ${
    user?.nickname || "사용자"
  }님! 오늘은 어떤 추리를 풀어볼까요?`;
  const { displayText, isComplete } = useTypingEffect(welcomeText, 80);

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

      {/* 로그인 상태에 따른 조건부 렌더링 */}
      {isLoggedIn ? (
        // 로그인된 사용자에게 보여줄 UI
        <div className="max-w-[1440px] mx-auto px-4 pb-9">
          <div className="flex flex-col items-center justify-center h-16 md:h-24">
            <div className="text-center">
              <p className="text-gray/80 text-lg font-light font-ownglyph">
                {displayText}
                {isComplete && <span className="ml-1">🕵️‍♂️</span>}
                {!isComplete && (
                  <span className="inline-block w-1 h-6 bg-gray/80 ml-1 animate-pulse"></span>
                )}
              </p>
            </div>
          </div>
        </div>
      ) : (
        // 로그인되지 않은 사용자에게 보여줄 UI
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
      )}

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

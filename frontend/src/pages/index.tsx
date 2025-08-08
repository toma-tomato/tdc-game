import MainTemplate from "@/layouts/MainTemplate";

const IndexPage = () => {
  return (
    <div className="min-h-screen bg-primary">
      {/* 헤더 섹션 */}
      <div className="text-center py-16 px-4">
        <div className="flex justify-center items-center gap-4 mb-6">
          <span className="text-6xl">🕵️</span>
          <span className="text-6xl">🐢</span>
        </div>
        <h1 className="text-white text-5xl md:text-6xl font-bold mb-4">
          거북이 탐정과 사건파일
        </h1>
        <p className="text-white/80 text-xl md:text-2xl font-light">
          진실을 찾아가는 추리 게임의 세계
        </p>
        <div className="mt-8 text-white/60 text-lg italic">
          "오늘도 고개를 숙이고 진실을 마주합니다..."
        </div>
      </div>

      {/* 메인 템플릿 */}
      <div className="max-w-[1440px] mx-auto px-4 pb-16">
        <MainTemplate />
      </div>

      {/* 로딩 메시지 (선택적) */}
      {/* <div className="text-center pb-8">
        <div className="inline-flex items-center gap-2 text-white/40 text-sm">
          <div className="w-4 h-4 border-2 border-white/40 border-t-transparent rounded-full animate-spin"></div>
          사건 파일을 정리하는 중...
        </div>
      </div> */}
    </div>
  );
};

export default IndexPage;

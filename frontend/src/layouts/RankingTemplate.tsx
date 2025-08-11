import RealTimeRanking from "@/components/ranking/RealTimeRanking";
import { useEffect } from "react";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";

const RankingTemplate = () => {
  // 🎯 랭킹 페이지 조회 추적
  useEffect(() => {
    track("page_viewed", {
      page_name: "rankings",
      previous_page: document.referrer ? "unknown" : "main",
      view_source: "direct_access",
      timestamp: getKoreanTimestamp(),
    });
  }, []);


  return (
    <div className=" bg-primary pt-10">
      {/* <div className="text-center py-1 px-4">
        <h1 className="text-gray text-pc-title-lg md:text-5xl font-bold mb-4 font-ownglyph">
          실시간 랭킹
        </h1>
      </div> */}

      {/* 메인 컨텐츠 영역 */}
      <div className="max-w-[1440px] mx-auto px-4 pb-16">
        <div className="bg-white rounded-xl border border-white/10 p-8 h-[calc(100vh-200px)] overflow-hidden">
          <RealTimeRanking
            limit={10}
            autoRefresh={true}
            refreshInterval={60000}
          />
        </div>
      </div>
    </div>
  );
};

export default RankingTemplate;

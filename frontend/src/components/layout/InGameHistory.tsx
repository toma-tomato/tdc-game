import { Card, CardTitle, CardContent } from "@/components/ui/card";
import HistoryList from "../chat/HistoryList";
import useProblemStore from "@/stores/problemStore";
import { useMemo } from "react";

const InGameHistory = () => {
  // 문제 정보 가져오기 (개별 구독으로 무한 루프 방지)
  const problemTitle = useProblemStore((state) => state.title);
  const problemContent = useProblemStore((state) => state.content);
  const problemDifficulty = useProblemStore((state) => state.difficulty);
  const problemGenres = useProblemStore((state) => state.genres);

  const problemInfo = useMemo(
    () => ({
      title: problemTitle,
      content: problemContent,
      difficulty: problemDifficulty,
      genres: problemGenres,
    }),
    [problemTitle, problemContent, problemDifficulty, problemGenres]
  );

  return (
    <Card className="bg-white rounded-xl border border-white/10 h-[500px] px-6">
      <CardTitle className="flex-1 min-h-0">
        <div className="flex gap-4">
          {/* 왼쪽 1/2: 질문 Record */}
          <div className="w-1/2 px-4 flex flex-col h-full">
            <div className="text-pc-title-sm font-semibold text-gray font-ownglyph">
              질문 Record
            </div>
            <CardContent className="pt-4 px-0 flex-1 min-h-0">
              <HistoryList />
            </CardContent>
          </div>

          {/* 오른쪽 1/2: 문제 정보 */}
          <div className="w-1/2 px-4">
            <div className="text-sm font-semibold text-point-400 font-ownglyph mb-1">
              문제 정보
            </div>
            <div className="text-xs text-gray font-ownglyph">
              <div className="mb-1">
                <span className="font-medium">제목:</span>{" "}
                {problemInfo.title || "로딩 중..."}
              </div>
              <div className="mb-1">
                <span className="font-medium">난이도:</span>{" "}
                {problemInfo.difficulty || "-"}
              </div>
              <div className="mb-1">
                <span className="font-medium">장르:</span>{" "}
                {problemInfo.genres?.join(", ") || "-"}
              </div>
              <div className="text-[10px] text-gray/70 leading-relaxed max-h-8 overflow-hidden">
                {problemInfo.content || "문제 내용을 불러오는 중..."}
              </div>
            </div>
          </div>
        </div>
      </CardTitle>
    </Card>
  );
};

export default InGameHistory;

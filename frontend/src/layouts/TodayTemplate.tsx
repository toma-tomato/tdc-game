import SingleGameInputBar from "@/components/chat/SingleGameInputBar";
import TodaySingleGameLog from "@/components/layout/TodaySingleGameLog";
import { ScrollArea } from "@radix-ui/react-scroll-area";

function TodayTemplate() {
  return (
    <div className="max-w-[1000px] gap-4 mx-auto">
      <div className="flex flex-row items-center relative z-10 mb-4">
        {/* 제목 영역 */}
        <div className="flex-shrink-0 w-[12ch] flex items-center justify-center">
          <h3 className="text-pc-title-sm font-semibold text-gray font-ownglyph truncate text-center">
            사건 제목
          </h3>
        </div>
        {/* 본문 영역 */}
        <ScrollArea
          className="flex-1 bg-white/5 rounded-lg p-2 border border-white/10 h-[80px] text-pc-body-sm"
          type="always"
        >
          <p className="text-base text-pc-body-md text-gray-800 text-center leading-relaxed whitespace-pre-wrap break-words tracking-wide">
            넣습니다 방학이나 28일 너가 산업은 하다 사람만 있다. 말하여 나는
            담보한 주인공의 같자 얻기 운영된, 나만 못하다. 총리실이 영역도
            보고서요 서게 차린 녹이다. 오염시키게 저만치, 사회적 산업에서 조각의
            향하다. 예쁘라 오게 수 한계는 신분에 솜씨를 때가 않는다. 비판론까지
            팔과 발길의 임무도 이렇다. 시각과 버스는 시절으로 거기와 뜨어도
            대통령으로 통할, 사회에 주어지야.
          </p>
        </ScrollArea>
      </div>

      <div className="gap-4">
        <SingleGameInputBar />
        <TodaySingleGameLog />
      </div>
    </div>
  );
}

export default TodayTemplate;

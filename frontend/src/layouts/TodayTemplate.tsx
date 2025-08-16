import SingleGameInputBar from "@/components/chat/SingleGameInputBar";
import TodaySingleGameLog from "@/components/layout/TodaySingleGameLog";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { useState } from "react";

function TodayTemplate() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  return (
    <div className="max-w-[960px] gap-4 mx-auto">
      <div className="h-[248px] flex flex-col justify-center relative z-10">
        <h3 className="text-pc-title-md font-semibold text-gray mb-2 text-center font-ownglyph">
          사건 제목
        </h3>
        <ScrollArea
          className="bg-white/5 rounded-lg p-2 border border-white/10 max-w-[600px] mx-auto relative overflow-hidden h-[120px] text-pc-body-sm"
          type="always"
        >
          <p className="text-base text-pc-body-md text-gray-800 text-center leading-relaxed whitespace-pre-wrap break-words relative z-10 tracking-wide">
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
        <SingleGameInputBar setQuestions={setQuestions} setAnswers={setAnswers} />
        <TodaySingleGameLog questions={questions} answers={answers} />
      </div>
    </div>
  );
}

export default TodayTemplate;

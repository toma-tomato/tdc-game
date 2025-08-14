"use client";

import TutorialStep from "./TutorialStep";

export default function TutorialSection() {
  return (
    <section
      id="tutorial"
      className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-center">
          게임 방법
        </h2>

        <div className="space-y-14 md:space-y-20">
          <TutorialStep
            step={1}
            title="거북 탐정과 사건파일"
            body={
              <>
                <p>질문을 통해 사건의 진실을 밝혀내는</p>
                <p>
                  <strong>질문형 스무고개 게임</strong>입니다.
                </p>
                <p>
                  <b>출제자 1명</b>과 <b>탐정 1~5명</b>이 함께 플레이합니다.
                </p>
              </>
            }
            images={["src/assets/TDC_image.svg", "src/assets/TDC_senior.png"]}
            imageAlt="거북탐정"
            colsMd={2}
            reverse
          />

          <TutorialStep
            step={2}
            title="사건파일 만들기"
            body={
              <>
                <p>
                  출제자는 마음에 드는 사건 하나를 선택하여{" "}
                  <strong>시니어 탐정</strong>이 됩니다.
                </p>
                <p>
                  사건을 고르면 <strong>사건파일(게임 방)</strong>이 생성되고
                  로비에 제목이 표시됩니다.
                </p>
                <p className="mb-4">
                  다른 플레이어들은 모두 <strong>거북 탐정</strong>이 되어
                  사건을 추리합니다.
                </p>

                <div className="bg-point-50 p-4 rounded-lg border-point-100 list-disc pl-5 space-y-1">
                  <p>📚 기존 사건 — 검증된 클래식 미스터리</p>
                  <p>✍️ 새로운 사건 — 직접 만든 오리지널</p>
                  <p>🤖 AI 생성 사건 — 새로운 사건 탭에서 자동 생성</p>
                </div>
              </>
            }
            images={[
              "src/assets/tutorial/02_select.png",
              "src/assets/tutorial/02_select_end.png",
            ]}
            imageAlt="사건파일 개설 UI"
            colsMd={1}
          />

          <TutorialStep
            step={3}
            title="사건 개요 공개"
            body={
              <>
                <p>사건파일에 입장하면 사건의 내용이 전원에게 공개됩니다.</p>
                <p>
                  단, <strong>정답(사건의 전말)</strong>은 시니어 탐정만 볼 수
                  있습니다.
                </p>
                <p>거북 탐정들은 공개된 내용을 바탕으로 질문을 준비합니다.</p>
              </>
            }
            images={["src/assets/TDC_image.svg"]}
            imageAlt="시니어탐정이 사건을 고르는 모습"
            colsMd={1}
            reverse
          />

          <TutorialStep
            step={4}
            title="게임 진행하기"
            body={
              <>
                <p>
                  거북 탐정들은 차례대로 <strong>오른쪽 아래 질문 칸</strong>에
                  질문을 합니다.
                </p>
                <p>
                  시니어 탐정은 <strong>예/아니오/상관없음</strong>으로만 대답할
                  수 있습니다.
                </p>
                <p className="mb-4">
                  힌트가 필요하다면 왼쪽 채팅창에 힌트를 요청하세요.
                </p>
                <div className="bg-point-50 p-4 rounded-lg border-point-100 list-disc pl-5 space-y-1">
                  <p>❓ 전체 질문 가능 횟수: 30회</p>
                  <p>⏰ 질문 제한 시간: 60초</p>
                </div>
              </>
            }
            images={["src/assets/TDC_image.svg"]}
            imageAlt="질문"
            colsMd={1}
            reverse
          />

          <TutorialStep
            step={5}
            title="정답 공개"
            body={
              <ul className="list-disc pl-5 space-y-1">
                <li>각 탐정당 3번의 정답 제출 기회</li>
                <li>정답 공개 후 전체 스토리 해설</li>
                <li>사건 좋아요 및 활동 기록 업데이트</li>
              </ul>
            }
            images={["src/assets/TDC_image.svg"]}
            imageAlt="사건 해결"
            colsMd={1}
          />

          <TutorialStep
            step={6}
            title="랭킹 페이지"
            body={
              <p>
                그동안 플레이된 사건들의 랭킹을 볼 수 있습니다. 여러분만의
                사건을 생성하여 랭킹에 올려보세요!
              </p>
            }
            images={["src/assets/TDC_image.svg"]}
            imageAlt="사건 해결"
            colsMd={1}
          />

          <TutorialStep
            step={7}
            title="사건파일 참여하러 가기"
            body={<p>지금 바로 거북탐정이 되어보세요!</p>}
            images={["src/assets/TDC_image.svg"]}
            imageAlt="사건 해결"
            colsMd={1}
          />
        </div>
      </div>
    </section>
  );
}

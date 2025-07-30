import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import GenreSelect from "@/components/selects/GenreSelect";
import DifficultySelect from "@/components/selects/DifficultySelect";

import DifficultyFilter from "@/components/filters/DifficultyFilter";
import GenreFilter from "@/components/filters/GenreFilter";
// import SearchFilter from "@/components/filters/SearchFilter";

const ProblemDrawer = () => {
  return (
    <>
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="outline">사건 고르기</Button>
        </DrawerTrigger>

        <DrawerContent className="h-[90%] px-6 py-4">
          <DrawerHeader>
            <DrawerTitle>사건 고르기</DrawerTitle>
          </DrawerHeader>

          <Tabs defaultValue="existing" className="mt-4 w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="existing">기존 사건</TabsTrigger>
              <TabsTrigger value="custom">새로운 사건</TabsTrigger>
            </TabsList>

            <TabsContent value="existing" className="h-full">
              <div className="flex h-full gap-4">
                {/* 왼쪽: 문제 리스트 + 필터 */}
                <div className="w-1/2 border-r pr-4 overflow-y-auto space-y-4">
                  <Input placeholder="사건 검색" />
                  <div className="flex gap-2 items-center flex-wrap text-sm">
                    <DifficultyFilter />
                    <GenreFilter />

                    {/* 전체 해제 */}
                    <Button variant="ghost" className="text-xs">
                      전체 해제
                    </Button>
                  </div>

                  {/* 문제 리스트 (예시 1개, 이후 함수로 처리해서 쭉 가져올 예정*/}
                  <div className="space-y-2 mt-2">
                    <div className="p-3 border rounded cursor-pointer hover:bg-muted">
                      <p className="font-semibold">제목제목</p>
                      <p className="text-xs text-muted-foreground">
                        ⭐⭐⭐ / 공포, 범죄
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: 문제 상세 */}
                <div className="w-1/2 overflow-y-auto">
                  <div className="space-y-3">
                    <h2 className="text-lg font-bold">제목제목</h2>
                    <p>내용내용내용내용</p>
                    <p>정답정답정답정답</p>
                    <p className="text-sm text-muted-foreground">
                      난이도: ⭐⭐⭐
                    </p>
                    <p className="text-sm text-muted-foreground">
                      장르: 공포, 범죄
                    </p>
                    <Button className="mt-2 center">이 사건 선택</Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="custom"
              className="pt-4 space-y-4 peer-invalid:visible"
            >
              <Input placeholder="사건 제목" />
              <Textarea placeholder="문제 내용" />
              <Textarea placeholder="정답" />
              <div className="flex items-center gap-2">
                <DifficultySelect></DifficultySelect>
                <GenreSelect></GenreSelect>
                <GenreSelect></GenreSelect>
                <GenreSelect></GenreSelect>
              </div>
              <Button>작성 완료</Button>
            </TabsContent>
          </Tabs>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default ProblemDrawer;

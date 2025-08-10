import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import DifficultySelect from "@/components/selects/DifficultySelect";
import GenreSelectionGroup from "@/components/selects/GenreSelectGroup";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

import type { SelectedProblem } from "@/types/problem/problem";
import { apiClient } from "@/services/api/apiClient";
import { useAuthStore } from "@/stores/authStore";
import { useNavigate } from "react-router-dom";

interface CustomProblemFormProps {
  onSubmit: (problem: SelectedProblem) => void;
}

const CustomProblemForm = ({ onSubmit }: CustomProblemFormProps) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [answer, setAnswer] = useState("");
  const [genres, setGenres] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<"EASY" | "NORMAL" | "HARD">(
    "EASY"
  );

  const { user } = useAuthStore();

  const handleSubmit = async () => {
    if (!user) {
      navigate("/signin");
      return;
    }

    const payload = {
      title,
      content,
      answer,
      genres,
      difficulty,
      creator: {
        id: user.userId,
        nickname: user.nickname,
      },
    };

    try {
      console.log("방금 만든 문제:", payload);
      const createdProblem = await apiClient.post<SelectedProblem>(
        "/problems/memory",
        payload
      );
      console.log("Memory 문제 생성 성공:", createdProblem);
      onSubmit({ ...createdProblem, problemType: "CUSTOM" });
    } catch (error) {
      console.error("문제 생성 실패:", error);      
      alert("문제 생성에 실패했습니다.");
    }
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="flex items-center gap-2">
        <DifficultySelect value={difficulty} onValueChange={setDifficulty} />
        <GenreSelectionGroup
          selectedGenres={genres}
          onGenreChange={setGenres}
          required
        />
        <TooltipProvider delayDuration={100}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="inline-flex items-center gap-1 cursor-pointer"
                onClick={() => {
                  // TODO: 여기서 AI 호출 로직 실행 (모달 열기, 프롬프트 열기 등)
                }}
              >
                AI 도움받기
                <HelpCircle className="h-4 w-4 opacity-70" aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              align="center"
              className="max-w-xs leading-relaxed"
            >
              AI의 도움이 받고 싶을 땐 도움을 요청해보세요!
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <Input
        placeholder="사건 제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Textarea
        placeholder="사건 내용"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <Textarea
        placeholder="정답"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <Button
        className="w-full"
        onClick={handleSubmit}
        disabled={!title || !content || !answer || genres.length === 0}
      >
        사건 작성 완료
      </Button>
    </div>
  );
};

export default CustomProblemForm;

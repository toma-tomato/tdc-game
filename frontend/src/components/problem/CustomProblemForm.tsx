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
import { HelpCircle, Loader2 } from "lucide-react";

import type { SelectedProblem } from "@/types/problem/problem";
import { apiClient } from "@/services/api/apiClient";
import { useAuthStore } from "@/stores/authStore";
import { useNavigate } from "react-router-dom";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";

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
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const { user } = useAuthStore();

  const handleSubmit = async () => {
    if (!user) {
      navigate("/signin");
      return;
    }

    track("problem_custom_create_attempted", {
      problem_title_length: title.length,
      problem_content_length: content.length,
      answer_length: answer.length,
      genres_count: genres.length,
      selected_difficulty: difficulty.toLowerCase(),
      timestamp: getKoreanTimestamp(),
    });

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

      track("problem_custom_created", {
        problem_title_length: title.length,
        problem_content_length: content.length,
        answer_length: answer.length,
        genres_count: genres.length,
        selected_difficulty: difficulty.toLowerCase(),
        timestamp: getKoreanTimestamp(),
      });

      console.log("Memory 문제 생성 성공:", createdProblem);
      onSubmit({ ...createdProblem, problemType: "CUSTOM" });
    } catch (error) {
      track("problem_custom_create_failed", {
        error_reason: "api_error",
        problem_title_length: title.length,
        problem_content_length: content.length,
        timestamp: getKoreanTimestamp(),
      });
      console.error("문제 생성 실패:", error);
      alert("문제 생성에 실패했습니다.");
    }
  };

  const handleAIGenerate = async () => {
    if (genres.length === 0) {
      alert("AI 문제 생성을 위해 장르를 먼저 선택해주세요.");
      return;
    }

    track("problem_ai_generate_attempted", {
      selected_genres: genres,
      timestamp: getKoreanTimestamp(),
    });

    setIsGeneratingAI(true);

    try {
      const response = await apiClient.post<{
        title: string;
        content: string;
        answer: string;
        genres: string[];
        difficulty: "EASY" | "NORMAL" | "HARD";
      }>("/ai/problems/generate", {
        genres: genres,
      });

      track("problem_ai_generated", {
        prompt_length: 0, // genres.join(',').length로 대체 가능
        generation_duration_seconds: 0, // 필요시 측정
        was_accepted: true, // 생성 성공 시 true
        edit_attempts: 0,
        generated_difficulty: response.difficulty.toLowerCase(),
        timestamp: getKoreanTimestamp(),
      });

      // AI로 생성된 데이터를 폼에 채움
      setTitle(response.title);
      setContent(response.content);
      setAnswer(response.answer);
      setDifficulty(response.difficulty);
      // 장르는 사용자가 이미 선택한 것을 유지 (AI가 반환하는 것과 다를 수 있음)

      alert("AI가 문제를 생성했습니다! 내용을 확인하고 수정해보세요.");
    } catch (error) {
      track("problem_ai_generate_failed", {
        error_reason: "api_error",
        selected_genres: genres,
        timestamp: getKoreanTimestamp(),
      });

      console.error("AI 문제 생성 실패:", error);
      alert("AI 문제 생성에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <div className="space-y-4 p-6">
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
                className="inline-flex items-center gap-1 cursor-pointer text-black hover:bg-point-200/50"
                onClick={handleAIGenerate}
                disabled={isGeneratingAI || genres.length === 0}
              >
                {isGeneratingAI ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    AI 생성 중...
                  </>
                ) : (
                  <>
                    AI 도움받기
                    <HelpCircle
                      className="h-4 w-4 opacity-70"
                      aria-hidden="true"
                    />
                  </>
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              align="center"
              className="max-w-xs leading-relaxed text-black"
            >
              {genres.length === 0
                ? "장르를 선택한 후 AI 도움을 받을 수 있습니다!"
                : "선택한 장르로 AI가 바다거북스프 문제를 생성해드려요!"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <Input
        className="text-black py-4"
        placeholder="사건 제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Textarea
        className="text-black h-30"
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
        className="w-full text-black hover:bg-point-200/50"
        onClick={handleSubmit}
        disabled={!title || !content || !answer || genres.length === 0}
      >
        사건 작성 완료
      </Button>
    </div>
  );
};

export default CustomProblemForm;

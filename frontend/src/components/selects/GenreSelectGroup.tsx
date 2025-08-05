// 3개의 장르 Select를 관리하는 그룹 컴포넌트입니다.
// 맨 앞 1개는 필수 선택, 이후 2개는 선택하지 않아도 동작합니다.

import { useState, useEffect } from "react";
import GenreSelect from "../selects/GenreSelect";
import { Badge } from "@/components/ui/badge";

interface GenreSelectionGroupProps {
  selectedGenres?: string[];
  onGenreChange?: (genres: string[]) => void;
  required?: boolean;
}

const GenreSelectionGroup = ({ 
  selectedGenres = ["", "", ""], 
  onGenreChange,
  required = false 
}: GenreSelectionGroupProps) => {
  const [genres, setGenres] = useState<string[]>(selectedGenres);

  // genres 상태가 변경될 때마다 부모에게 알림
  useEffect(() => {
    // 빈 문자열 제거하고 실제 선택된 장르만 전달
    const filteredGenres = genres.filter(genre => genre !== "");
    onGenreChange?.(filteredGenres);
  }, [genres, onGenreChange]);

  // 개별 Select의 값이 변경될 때 호출
  const handleGenreChange = (index: number, value: string) => {
    const newGenres = [...genres];
    newGenres[index] = value;
    setGenres(newGenres);
  };

  // 현재 선택된 모든 장르 목록 (중복 선택 방지용)
  const allSelectedGenres = genres.filter(genre => genre !== "");

  // 필수 선택 조건 확인
  const hasRequiredSelection = allSelectedGenres.length > 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">
          장르 선택 {required && <span className="text-red-500">*</span>}
        </span>
        {required && !hasRequiredSelection && (
          <span className="text-xs text-red-500">(최소 1개 선택 필요)</span>
        )}
      </div>
      
      <div className="flex items-center gap-2">
        <GenreSelect
          value={genres[0]}
          onValueChange={(value) => handleGenreChange(0, value)}
          placeholder="장르 1"
          selectedGenres={allSelectedGenres.filter((_, idx) => idx !== 0)}
          selectIndex={0}
        />
        
        <GenreSelect
          value={genres[1]}
          onValueChange={(value) => handleGenreChange(1, value)}
          placeholder="장르 2"
          selectedGenres={allSelectedGenres.filter((_, idx) => idx !== 1)}
          selectIndex={1}
        />
        
        <GenreSelect
          value={genres[2]}
          onValueChange={(value) => handleGenreChange(2, value)}
          placeholder="장르 3"
          selectedGenres={allSelectedGenres.filter((_, idx) => idx !== 2)}
          selectIndex={2}
        />
      </div>

      {/* 선택된 장르들 표시 */}
      {allSelectedGenres.length > 0 && (
        <div className="flex gap-1 flex-wrap">
          {allSelectedGenres.map((genre, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {genre}
            </Badge>
          ))}
        </div>
      )}

      {/* 검증 상태 표시 */}
      {required && (
        <div className={`text-xs ${hasRequiredSelection ? 'text-gray-600' : 'text-red-500'}`}>
          {hasRequiredSelection 
            ? `장르를 정상적으로 선택하셨습니다.` 
            : '최소 1개 장르를 선택해주세요.'
          }
        </div>
      )}
    </div>
  );
};

export default GenreSelectionGroup;
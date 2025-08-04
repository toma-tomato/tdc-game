import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FILTER_OPTIONS } from "@/constants/filterOptions";

// 창작문제 - 장르(태그) 선택 1, 2, 3
const GenreSelect = () => {
  return (
    <Select>
      <SelectTrigger className="w-[120px]">
        <SelectValue placeholder="태그" />
      </SelectTrigger>
      <SelectContent>
        {FILTER_OPTIONS.genres.map((genre, index) => (
          <SelectItem key={index} value={genre.value}>
            {genre.value}
          </SelectItem>
        ))}
        {/* <SelectItem value="genre-2">공포</SelectItem>
        <SelectItem value="genre-3">스릴러</SelectItem>
        <SelectItem value="genre-4">범죄</SelectItem>
        <SelectItem value="genre-5">코믹</SelectItem>
        <SelectItem value="genre-6">일상</SelectItem>
        <SelectItem value="genre-7">교훈</SelectItem>
        <SelectItem value="genre-8">평화</SelectItem> */}
      </SelectContent>
    </Select>
  );
};

export default GenreSelect;

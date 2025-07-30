import {
  Select,
  SelectContent,
  //   SelectGroup,
  SelectItem,
  //   SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// 창작문제 - 태그 선택 1, 2, 3
const GenreSelect = () => {
  return (
    <Select>
      <SelectTrigger className="w-[120px]">
        <SelectValue placeholder="태그" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="genre-1">없음</SelectItem>
        <SelectItem value="genre-2">공포</SelectItem>
        <SelectItem value="genre-3">스릴러</SelectItem>
        <SelectItem value="genre-4">범죄</SelectItem>
        <SelectItem value="genre-5">코믹</SelectItem>
        <SelectItem value="genre-6">일상</SelectItem>
        <SelectItem value="genre-7">교훈</SelectItem>
        <SelectItem value="genre-8">평화</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default GenreSelect;

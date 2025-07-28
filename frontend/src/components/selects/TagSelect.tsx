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
const TagSelect = () => {
  return (
    <Select>
      <SelectTrigger className="w-[120px]">
        <SelectValue placeholder="태그" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="tag-1">없음</SelectItem>
        <SelectItem value="tag-2">공포</SelectItem>
        <SelectItem value="tag-3">스릴러</SelectItem>
        <SelectItem value="tag-4">범죄</SelectItem>
        <SelectItem value="tag-5">코믹</SelectItem>
        <SelectItem value="tag-6">일상</SelectItem>
        <SelectItem value="tag-7">교훈</SelectItem>
        <SelectItem value="tag-8">평화</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default TagSelect;

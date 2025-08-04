import {
  Select,
  SelectContent,
  //   SelectGroup,
  SelectItem,
  //   SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FILTER_OPTIONS } from "@/constants/filterOptions";

// 창작문제 - 난이도 선택
const DifficultySelect = () => {
  return (
    <Select>
      <SelectTrigger className="w-[120px]">
        <SelectValue placeholder="난이도" />
      </SelectTrigger>
      <SelectContent>
        {FILTER_OPTIONS.difficulties.map((difficulty, index) => (
          <SelectItem key={index} value={difficulty.value}>
            {difficulty.icon} {difficulty.value}
          </SelectItem>
        ))}

        {/* <SelectItem value="easy">🌱 쉬움</SelectItem>
        <SelectItem value="normal">⚡ 보통</SelectItem>
        <SelectItem value="hard">🔥 어려움</SelectItem> */}
      </SelectContent>
    </Select>
  );
};

export default DifficultySelect;
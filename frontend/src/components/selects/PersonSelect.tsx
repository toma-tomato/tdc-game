import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// 방 만들기 - 최대 인원 선택
const PersonSelect = () => {
  return (
    <>
      <Select>
        <SelectTrigger className="w-[230px]">
          <SelectValue placeholder="최대 인원" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="person-two">2</SelectItem>
          <SelectItem value="person-three">3</SelectItem>
          <SelectItem value="person-four">4</SelectItem>
          <SelectItem value="person-five">5</SelectItem>
          <SelectItem value="person-six">6</SelectItem>
        </SelectContent>
      </Select>
    </>
  );
};

export default PersonSelect;

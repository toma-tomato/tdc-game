import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// 방 만들기 - 제한 시간 선택
const TimeSelect = () => {
  return (
    <>
      <Select>
        <SelectTrigger className="w-1/2">
          <SelectValue placeholder="제한 시간" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="minute-ten">10분</SelectItem>
          <SelectItem value="minute-fifteen">15분</SelectItem>
          <SelectItem value="minute-twenty">20분</SelectItem>
          <SelectItem value="minute-twentyfive">25분</SelectItem>
          <SelectItem value="minute-thirty">30분</SelectItem>
        </SelectContent>
      </Select>
    </>
  );
};

export default TimeSelect;

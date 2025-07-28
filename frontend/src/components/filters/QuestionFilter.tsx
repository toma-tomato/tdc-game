import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const QuestionFilter = () => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-[180px]">
          사건 유형 필터
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-2">
          <div className="grid grid-cols-3 items-center gap-4">
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="question-exist" />
              <label htmlFor="question-exist" className="text-sm">
                기존 사건
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="question-new" />
              <label htmlFor="question-new" className="text-sm">
                새로운 사건
              </label>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default QuestionFilter;

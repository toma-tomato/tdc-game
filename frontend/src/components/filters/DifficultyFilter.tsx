import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const DifficultyFilter = () => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-[180px]">
          난이도 필터
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-2">
          <div className="grid grid-cols-3 items-center gap-4">
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="easy" />
              <label htmlFor="easy" className="text-sm">
                ⭐
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="normal" />
              <label htmlFor="normal" className="text-sm">
                ⭐⭐
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="hard" />
              <label htmlFor="hard" className="text-sm">
                ⭐⭐⭐
              </label>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DifficultyFilter;

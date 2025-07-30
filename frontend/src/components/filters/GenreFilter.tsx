import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const GenreFilter = () => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-[180px]">
          장르 필터
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-2">
          <div className="grid grid-cols-3 items-center gap-4">
            <div className="flex items-center space-x-2 space-y-2">
              {/* Checkbox에 id 가져와서 동작하게 만들 예정 */}
              <Checkbox id="genre-2" />
              <label htmlFor="genre-2" className="text-sm">
                공포
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="genre-3" />
              <label htmlFor="genre-3" className="text-sm">
                스릴러
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="genre-4" />
              <label htmlFor="genre-4" className="text-sm">
                범죄
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="genre-5" />
              <label htmlFor="genre-5" className="text-sm">
                코믹
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="genre-6" />
              <label htmlFor="genre-6" className="text-sm">
                일상
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="genre-7" />
              <label htmlFor="genre-7" className="text-sm">
                교훈
              </label>
            </div>
            <div className="flex items-center space-x-2 space-y-2">
              <Checkbox id="genre-8" />
              <label htmlFor="genre-8" className="text-sm">
                평화
              </label>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default GenreFilter;

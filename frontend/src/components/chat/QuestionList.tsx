import { ScrollArea } from "../ui/scroll-area";
import { useRef } from "react";

const QuestionList = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <ScrollArea className="h-full w-full h-[280px] rounded-md scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 overflow-y-auto">
      <div className="flex flex-col gap-4 min-h-0">
        <div ref={scrollRef} />
      </div>
    </ScrollArea>
  );
};

export default QuestionList;

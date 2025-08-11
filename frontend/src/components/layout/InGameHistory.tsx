import { Card, CardTitle, CardContent } from "@/components/ui/card";
import HistoryList from "../chat/HistoryList";

const InGameHistory = () => {
  return (
    <Card className="bg-white rounded-xl border border-white/10 max-h-[500px] px-6 h-full">
      <CardTitle>
        <span className="text-pc-title-sm px-4 font-semibold text-gray font-ownglyph">
          질문 Record
        </span>
      </CardTitle>
      <CardContent className="p-0 overflow-y-auto h-full">
        <HistoryList />
      </CardContent>
    </Card>
  );
};

export default InGameHistory;

import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import RoomCard from "@/components/cards/RoomCard";
import CreateRoomDialog from "@/components/dialogs/CreateRoomDialog";
import DifficultyFilter from "@/components/filters/DifficultyFilter";
import GenreFilter from "@/components/filters/GenreFilter";
import ProblemFilter from "@/components/filters/ProblemFilter";
import SearchFilter from "@/components/filters/SearchFilter";
import logo from "@/assets/logo_title_white.png";
import { useRoomFilter } from "@/hooks/useRoomFilter";
import { useNavigate } from "react-router-dom";
import { RefreshCw, ArrowLeft } from "lucide-react";
import useLobbyStore from "@/stores/lobbyStore";
import { sendGetRoomList, sendJoinRoom } from "@/websocket/sender";
import { useCallback, useEffect } from "react";
import { joinLobby, leaveLobby } from "@/websocket/subscription";

const LobbyTemplate = () => {
  const {
    roomList,
    isLoading,
    isRefreshing,
    // lastUpdated,
    setLoading,
    setRefreshing,
  } = useLobbyStore();
  // const roomList = useLobbyStore(state => state.roomList);

  const {
    filters,
    filteredData: filteredRooms,
    updateFilter,
    clearFilters,
    hasActiveFilters,
  } = useRoomFilter(roomList);

  const navigate = useNavigate();

  // 방 목록 새로고침
  const refreshRoomList = useCallback(() => {
    console.log("방 목록 새로고침 요청");
    setRefreshing(true);
    sendGetRoomList();

    // 타임아웃 설정 (10초 후 강제 로딩 해제)
    setTimeout(() => {
      setRefreshing(false);
    }, 10000);
  }, [setRefreshing]);

  // 컴포넌트 마운트 시 로비 구독 및 방 목록 요청
  useEffect(() => {
    setLoading(true);

    joinLobby();
    sendGetRoomList();

    // 5초 후 초기 로딩 강제 해제 (백엔드 응답이 없을 경우 대비)
    const loadingTimer = setTimeout(() => {
      console.log("초기 로딩 타임아웃");
      setLoading(false);
    }, 5000);

    return () => {
      clearTimeout(loadingTimer);
      leaveLobby();
    };
  }, [setLoading]);

  // 주기적 새로고침 (1분마다)
  useEffect(() => {
    const refreshInterval = setInterval(() => {
      console.log("1분이 지나 새로고침 실행");
      refreshRoomList();
    }, 60000); // 1분마다 새로고침

    return () => {
      clearInterval(refreshInterval);
    };
  }, [refreshRoomList]);

  // 수동 새로고침 핸들러
  const handleManualRefresh = () => {
    console.log("새로고침 버튼 클릭");
    refreshRoomList();
  };

  const handleRoomClick = (roomId: number) => {
    console.log(`방 ${roomId}번에 입장 시도`);
    sendJoinRoom(roomId);
    navigate(`/room/${roomId}`);
  };

  const onLeave = () => {
    try {
      console.log("홈으로 이동");
      leaveLobby();
      navigate("/");
    } catch {
      alert("홈으로 나가기에 실패하였습니다.");
    }
  };

  return (
    <div className="min-h-screen bg-primary">
      {/* 헤더 섹션 */}
      <div className="text-center py-16 px-4">
        {/* 이전으로 돌아가기 버튼 */}
        <div className="absolute top-8 left-8">
          <Button
            onClick={onLeave}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10 flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            탐정 사무소로
          </Button>
        </div>

        <h1 className="text-white text-3xl md:text-4xl font-bold mb-4">
          📁 사건 파일 보관소
        </h1>
        <p className="text-white/80 text-xl font-light">
          진행 중인 사건들을 확인하고 수사에 참여하세요
        </p>
      </div>

      {/* 필터 섹션 */}
      <div className="max-w-[1440px] mx-auto px-4 mb-8">
        <div className="flex flex-wrap items-center justify-end gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <DifficultyFilter
              selectedDifficulties={filters.difficulties}
              onDifficultyChange={(difficulties) =>
                updateFilter("difficulties", difficulties)
              }
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <ProblemFilter
              selectedProblemTypes={filters.problemTypes}
              onProblemTypeChange={(problemTypes) =>
                updateFilter("problemTypes", problemTypes)
              }
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <GenreFilter
              selectedGenres={filters.genres}
              onGenreChange={(genres) => updateFilter("genres", genres)}
            />
          </div>
          <div className="flex items-center gap-2">
            <SearchFilter
              searchQuery={filters.searchQuery}
              onSearchChange={(query) => updateFilter("searchQuery", query)}
              placeholder="검색어"
            />
            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="text-white border-white/30 hover:bg-white/10"
              ></Button>
            )}
          </div>
        </div>
      </div>

      {/* 메인 컨텐츠 영역 */}
      <div className="max-w-[1440px] mx-auto px-4 pb-16">
        {/* 방 목록 */}
        <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-6">
          {/* 방 목록과 액션 버튼들 */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleManualRefresh}
                  variant="ghost"
                  size="sm"
                  disabled={isRefreshing}
                  className="text-white hover:bg-white/10 flex items-center gap-2"
                >
                  <RefreshCw
                    size={16}
                    className={isRefreshing ? "animate-spin" : ""}
                  />
                  새 사건 등록
                </Button>
              </div>
            </div>
            <CreateRoomDialog />
          </div>
          <ScrollArea className="h-[60vh]">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-16 text-white/70">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
                <p className="text-sm">방 목록을 불러오는 중...</p>
                <p className="text-xs mt-2 text-white/50">
                  연결 및 데이터 로딩 중입니다.
                </p>
              </div>
            ) : filteredRooms.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-white/70">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-lg font-medium mb-2">
                  검색 결과가 없습니다.
                </h3>
                <p className="text-sm text-center">
                  {hasActiveFilters
                    ? "다른 필터 조건을 시도해보세요."
                    : "현재 진행 중인 사건이 없습니다."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredRooms.map((room) => (
                  <RoomCard
                    key={room.roomId}
                    room={room}
                    onClick={handleRoomClick}
                  />
                ))}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* 하단 로고 */}
        <div className="text-center mt-8">
          <img src={logo} alt="로고" className="mx-auto opacity-70" />
        </div>
      </div>
    </div>
  );
};

export default LobbyTemplate;

// src/components/Header.tsx
import { Link, useNavigate, useLocation } from "react-router-dom";
import useUserStore from "@/stores/userStore";
import { useEffect } from "react";
import { track } from "@amplitude/analytics-browser";
import { getKoreanTimestamp } from "@/utils/KoreanTimestamp";
import TDC_logo from "@/assets/TDC_logo.svg";
import TDC_image from "@/assets/TDC_image.svg";
import { useAuthStore } from "@/stores/authStore";
import { isGuestUser } from "@/types/auth";
import { useGoogleAuth } from "@/hooks/useGoogleAuth";
import { Menu } from "lucide-react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userId, userName, setUserFromStorage, setUser } = useUserStore();
  const { user } = useAuthStore();
  const { isLoading: isGoogleLoading, handleGoogleLogin } = useGoogleAuth();

  useEffect(() => {
    setUserFromStorage();
  }, [setUserFromStorage]);

  const handleLogout = () => {
    track("user_logged_out", {
      logout_method: "header_button",
      timestamp: getKoreanTimestamp(),
    });

    sessionStorage.removeItem("auth-storage");
    setUser(0, "");
    navigate("/");
    window.location.reload();
  };

  const handleNavigateToRankings = () => {
    // 랭킹 페이지 접근 추적
    track("page_viewed", {
      page_name: "rankings",
      previous_page: location.pathname.replace("/", "") || "main",
      access_method: "header_navigation",
      timestamp: getKoreanTimestamp(),
    });

    navigate("/rankings");
  };

  const handleNavigateToLobby = () => {
    track("page_navigation", {
      from_page: location.pathname.replace("/", "") || "main",
      to_page: "profile",
      navigation_method: "header_link",
      timestamp: getKoreanTimestamp(),
    });

    navigate("/lobby");
  };

  const handleNavigateToProfile = () => {
    // 프로필 페이지 접근 추적
    track("page_viewed", {
      page_name: "profile",
      previous_page: location.pathname.replace("/", "") || "main",
      access_method: "header_navigation",
      timestamp: getKoreanTimestamp(),
    });

    navigate("/profile");
  };

  const handleNavigateToTutorial = () => {
    // 튜토리얼 페이지 접근 추적
    track("page_viewed", {
      page_name: "tutorial",
      previous_page: location.pathname.replace("/", "") || "main",
      access_method: "header_navigation",
      timestamp: getKoreanTimestamp(),
    });

    navigate("/tutorial");
  };

  const handleNavigateToToday = () => {
    // 오늘의 바거슾 페이지 접근 추적
    track("page_viewed", {
      page_name: "today",
      previous_page: location.pathname.replace("/", "") || "main",
      access_method: "header_navigation",
      timestamp: getKoreanTimestamp(),
    });

    navigate("/today");
  };

  const handleMigration = async () => {
    // 정회원 되기 버튼 클릭 추적
    track("guest_migration_requested", {
      from_page: location.pathname.replace("/", "") || "main",
      source: "header_button",
      timestamp: getKoreanTimestamp(),
    });

    // 구글 로그인을 통해 마이그레이션 모드로 진행
    sessionStorage.setItem("migrationMode", "true");

    try {
      await handleGoogleLogin();
    } catch (error) {
      // 에러 발생 시 플래그 제거
      sessionStorage.removeItem("migrationMode");
    }
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="flex items-center justify-between px-4 py-4 bg-primary sm:hidden">
        <Link to="/" className="flex items-center">
          <img
            src={TDC_logo}
            style={{
              width: "60px",
              height: "30px",
              padding: "2px",
            }}
            alt="Logo"
          />
        </Link>

        <Drawer direction="right">
          <DrawerTrigger asChild>
            <button className="text-point-500 p-2">
              <Menu size={24} />
            </button>
          </DrawerTrigger>
          <DrawerContent className="bg-primary border-gray-200">
            <DrawerHeader>
              <DrawerTitle className="text-point-500 font-ownglyph text-lg font-bold">
                메뉴
              </DrawerTitle>
            </DrawerHeader>

            <div className="p-4 space-y-4 flex-1">
              <DrawerClose asChild>
                <button
                  onClick={() => navigate("/")}
                  className={`block w-full text-left py-3 px-4 rounded-lg text-point-500 font-ownglyph text-lg hover:bg-gray-100 ${
                    location.pathname === "/" ? "font-black" : "font-normal"
                  }`}
                >
                  홈
                </button>
              </DrawerClose>

              <DrawerClose asChild>
                <button
                  onClick={handleNavigateToRankings}
                  className={`block w-full text-left py-3 px-4 rounded-lg text-point-500 font-ownglyph text-lg hover:bg-gray-100 ${
                    location.pathname === "/rankings"
                      ? "font-black"
                      : "font-normal"
                  }`}
                >
                  인기 사건 랭킹
                </button>
              </DrawerClose>

              <DrawerClose asChild>
                <button
                  onClick={handleNavigateToLobby}
                  className={`block w-full text-left py-3 px-4 rounded-lg text-point-500 font-ownglyph text-lg hover:bg-gray-100 ${
                    location.pathname === "/lobby"
                      ? "font-black"
                      : "font-normal"
                  }`}
                >
                  사건 파일 목록
                </button>
              </DrawerClose>

              <DrawerClose asChild>
                <button
                  onClick={handleNavigateToToday}
                  className={`block w-full text-left py-3 px-4 rounded-lg text-point-500 font-ownglyph text-lg hover:bg-gray-100 ${
                    location.pathname === "/today"
                      ? "font-black"
                      : "font-normal"
                  }`}
                >
                  오늘의 사건 의뢰
                </button>
              </DrawerClose>

              <DrawerClose asChild>
                <button
                  onClick={handleNavigateToTutorial}
                  className={`block w-full text-left py-3 px-4 rounded-lg text-point-500 font-ownglyph text-lg hover:bg-gray-100 ${
                    location.pathname === "/tutorial"
                      ? "font-black"
                      : "font-normal"
                  }`}
                >
                  게임 방법
                </button>
              </DrawerClose>

              <div className="border-t border-gray-200 pt-4 mt-4">
                {userId !== 0 ? (
                  <>
                    <DrawerClose asChild>
                      <button
                        onClick={handleNavigateToProfile}
                        className="block w-full text-left py-3 px-4 rounded-lg hover:bg-gray-100"
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={TDC_image}
                            style={{
                              width: "32px",
                              height: "32px",
                              padding: "2px",
                            }}
                            alt="Profile"
                          />
                          <span className="text-point-500 font-ownglyph">
                            {userName}
                          </span>
                        </div>
                      </button>
                    </DrawerClose>

                    {isGuestUser(user) ? (
                      <DrawerClose asChild>
                        <button
                          onClick={handleMigration}
                          disabled={isGoogleLoading}
                          className="block w-full text-left py-3 px-4 rounded-lg text-point-500 font-ownglyph hover:bg-gray-100 disabled:text-point-500-400"
                        >
                          {isGoogleLoading ? "연동 중..." : "정회원 되기"}
                        </button>
                      </DrawerClose>
                    ) : (
                      <DrawerClose asChild>
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left py-3 px-4 rounded-lg text-point-500 font-ownglyph hover:bg-gray-100"
                        >
                          로그아웃
                        </button>
                      </DrawerClose>
                    )}
                  </>
                ) : (
                  <DrawerClose asChild>
                    <button
                      onClick={() => navigate("/signup")}
                      className="block w-full text-left py-3 px-4 rounded-lg text-point-500 font-ownglyph hover:bg-gray-100"
                    >
                      회원가입
                    </button>
                  </DrawerClose>
                )}
              </div>
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      {/* Desktop Header */}
      <div className="hidden sm:flex relative items-center justify-between px-12 py-6 bg-primary">
        <div className="flex items-center">
          <Link to="/" className="flex items-center">
            <img
              src={TDC_logo}
              style={{
                width: "80px",
                height: "40px",
                padding: "4px",
              }}
              alt="Logo"
            />
          </Link>
        </div>

        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-10 text-point-500 font-ownglyph text-xl font-bold">
          <button
            onClick={handleNavigateToRankings}
            className={`${location.pathname === "/rankings" ? "text-3xl" : ""}`}
          >
            인기 사건 랭킹
          </button>
          <span>|</span>
          <button
            onClick={handleNavigateToLobby}
            className={`${location.pathname === "/lobby" ? "text-3xl" : ""}`}
          >
            사건 파일 목록
          </button>
          <span>|</span>
          <button
            onClick={handleNavigateToToday}
            className={`${location.pathname === "/today" ? "text-3xl" : ""}`}
          >
            오늘의 사건 의뢰
          </button>
          <span>|</span>
          <button
            onClick={handleNavigateToTutorial}
            className={`${location.pathname === "/tutorial" ? "text-3xl" : ""}`}
          >
            게임 방법
          </button>
        </div>

        <div className="flex items-center gap-10">
          {userId !== 0 ? (
            <>
              <button
                onClick={handleNavigateToProfile}
                className="hover:underline"
              >
                <div className="flex items-center gap-1">
                  <img
                    src={TDC_image}
                    style={{
                      width: "40px",
                      height: "40px",
                      padding: "4px",
                    }}
                    alt="Logo"
                  />
                  <span className="text-point-500">{userName}</span>
                </div>
              </button>

              {isGuestUser(user) ? (
                <button
                  onClick={handleMigration}
                  disabled={isGoogleLoading}
                  className="text-point-500 disabled:text-point-500-400"
                >
                  {isGoogleLoading ? "연동 중..." : "정회원 되기"}
                </button>
              ) : (
                <button onClick={handleLogout} className="text-point-500">
                  로그아웃
                </button>
              )}
            </>
          ) : (
            <button onClick={() => navigate("/signup")} className="text-point-500">
              회원가입
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Header;

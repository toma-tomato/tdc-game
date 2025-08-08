import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/authStore"; // authStore 사용
import { Link } from "react-router-dom";
import profile from "@/assets/profile_black.png";
import { apiClient } from "@/services/api/apiClient";
import type { User } from "@/types/auth";
import { useEffect, useState } from "react";
import { Alert, AlertDescription } from "../ui/alert";
import { LogoutButton } from "@/components/buttons/LogoutButton";
import { refreshToken } from "@/services/api/auth/refreshApi";

const ProfileCard = () => {
  const { user: authUser } = useAuthStore(); // authStore에서 사용자 정보 가져오기
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUserProfile = async () => {
    // authStore의 user에서 userId 가져오기
    const userId = authUser?.userId;
    
    if (!userId || userId <= 0) {
      setError("유효하지 않은 사용자 ID입니다.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const userData = await apiClient.get<User>(`/users/${userId}`);
      setUser(userData);
    } catch (err) {
      console.error("프로필 조회 실패:", err);
      setError("프로필 정보를 불러오는데 실패했습니다.");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const testRefresh = async () => {
    try {
      // 아무 protected API 호출
      const result = await refreshToken();
      console.log('테스트 성공:', result);
    } catch (error) {
      console.log('테스트 실패:', error);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, [authUser?.userId]); // authUser의 userId가 변경될 때마다 실행

  // authUser가 없는 경우 (로그인되지 않음)
  if (!authUser) {
    return (
      <Card className="w-full max-w-sm text-center">
        <CardContent className="p-6">
          <Alert className="mb-4">
            <AlertDescription>로그인이 필요합니다.</AlertDescription>
          </Alert>
          <Link to="/login">
            <Button variant="default" className="w-full">
              로그인 페이지로 이동
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card className="w-full max-w-sm text-center">
        <CardContent className="p-6">
          <div className="text-center">프로필을 불러오는 중...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full max-w-sm text-center">
        <CardContent className="p-6">
          <Alert className="mb-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <Button
            onClick={fetchUserProfile}
            variant="outline"
            className="w-full mb-4"
          >
            다시 시도
          </Button>
          <Link to="/lobby">
            <Button variant="default" className="w-full">
              로비로 돌아가기
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  // 사용자 데이터가 없는 경우
  if (!user) {
    return (
      <Card className="w-full max-w-sm text-center">
        <CardContent className="p-6">
          <div className="text-center mb-4">
            프로필 정보를 찾을 수 없습니다.
          </div>
          <Link to="/lobby">
            <Button variant="default" className="w-full max-w-xs">
            로비로 돌아가기
          </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  // 승률
  const winRate =
    user.totalGames > 0
      ? ((user.wins / user.totalGames) * 100).toFixed(1)
      : "0.0";

  const joinDate = new Date(user.createdAt).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className="w-full max-w-sm text-center">
      <CardHeader>
        <div className="text-center">
          <img src={profile} alt="프로필" className="w-32 h-32 mx-auto mb-4" />
        </div>
        <CardTitle>내 프로필</CardTitle>
        <CardDescription>
          오늘도 고개를 숙이고 진실을 마주합니다...
        </CardDescription>
      </CardHeader>
      <CardContent>        
        <div className="grid gap-4">
          <div className="grid gap-3">
            <h4 className="text-sm font-medium">닉네임</h4>
            <p className="text-lg font-semibold">{user.nickname || authUser.nickname || "닉네임을 불러올 수 없습니다."}</p>
          </div>
          <div className="grid gap-3">
            <h4 className="text-sm font-medium">참여한 사건</h4>
            <p className="text-lg font-semibold">{user.totalGames}건</p>
          </div>
          <div className="grid gap-3">
            <h4 className="text-sm font-medium">해결한 사건</h4>
            <p className="text-lg font-semibold">{user.wins}건</p>
          </div>
          <div className="grid gap-3">
            <h4 className="text-sm font-medium">승률</h4>
            <p className="text-lg font-semibold">{winRate}%</p>
          </div>
          <div className="grid gap-3">
            <p className="text-sm">{joinDate}부터 함께하셨습니다.</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-center justify-center gap-3 pt-6">
        <Button onClick={fetchUserProfile} variant="outline" className="w-full max-w-xs">
          새로고침
        </Button>
        <Link to="/lobby">
          <Button variant="default" className="w-full max-w-xs">
            로비로 돌아가기
          </Button>
        </Link>
        <LogoutButton variant="default" className="w-full max-w-xs">
          로그아웃
        </LogoutButton>
        <button onClick={testRefresh}>토큰 갱신 테스트</button>
      </CardFooter>
    </Card>
  );
};

export default ProfileCard;
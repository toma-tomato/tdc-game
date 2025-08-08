import { Routes, Route } from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { openConnect } from "@/websocket/webSocketConnection";
import useUserStore from "@/stores/userStore";

// Lazy-loaded pages
const IndexPage = lazy(() => import("@/pages/index"));
const RoomPage = lazy(() => import("@/pages/room"));
const LobbyPage = lazy(() => import("@/pages/lobby"));
const LoginPage = lazy(() => import("@/pages/login"));
const SignupPage = lazy(() => import("@/pages/signup"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const ProfilePage = lazy(() => import("@/pages/profile"));
const RankingPage = lazy(() => import("@/pages/ranking"));

function Router() {
  useEffect(() => {
    useUserStore.getState().setUserFromStorage();
    openConnect(); // 앱 시작 시 WebSocket 연결 시도
  }, []);

  // 보호된 라우트 정의
  const protectedRoutes = [
    { path: "/lobby", element: <LobbyPage /> },
    { path: "/room/:id", element: <RoomPage /> },
    { path: "/users/:userId", element: <ProfilePage /> },
    { path: "/rankings", element: <RankingPage /> },
  ];

  // 공개 라우트 정의
  const publicRoutes = [
    { path: "/", element: <IndexPage /> },
    { path: "/login", element: <LoginPage /> },
    { path: "/signup", element: <SignupPage /> },
  ];

  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900" />
        </div>
      }
    >
      <Routes>
        {/* 공개 라우트 */}
        {publicRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}

        {/* 보호된 라우트 */}
        {protectedRoutes.map(({ path, element }) => (
          <Route
            key={path}
            path={path}
            element={<ProtectedRoute>{element}</ProtectedRoute>}
          />
        ))}

        {/* Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default Router;

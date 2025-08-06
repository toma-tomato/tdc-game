import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import "./styles/App.css";
import LogoHeader from "./components/layout/LogoHeader";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Lazy-loaded pages
const IndexPage = lazy(() => import("./pages"));
const RoomPage = lazy(() => import("./pages/room"));
const LobbyPage = lazy(() => import("./pages/lobby"));
const LoginPage = lazy(() => import("./pages/login"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function App() {
  return (
    <>
      <LogoHeader />
      <Suspense
        fallback={
          <div className="flex justify-center items-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900" />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<IndexPage />} />

          <Route
            path="/lobby"
            element={
              <ProtectedRoute>
                <LobbyPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/room/:id"
            element={
              <ProtectedRoute>
                <RoomPage />
              </ProtectedRoute>
            }
          />

          <Route path="/login" element={<LoginPage />} />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;

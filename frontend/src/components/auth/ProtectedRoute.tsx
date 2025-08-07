import { Navigate } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  exp?: number; // 토큰 만료 시간 (초 단위)
}

export default function ProtectedRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode<JwtPayload>(token);

    // exp가 존재하고 현재 시간이 만료 시간 이후면 만료 처리
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem("token"); // 만료된 토큰 제거
      return <Navigate to="/login" replace />;
    }
  } catch (error) {
    console.error("Invalid token:", error);
    localStorage.removeItem("token");
    return <Navigate to="/login" replace />;
  }

  return children;
}

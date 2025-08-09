// src/components/Header.tsx
import { Link, useNavigate } from "react-router-dom";
import useUserStore from "@/stores/userStore";
import { useEffect } from "react";
import TDC_logo from "@/assets/TDC_logo.svg";
import TDC_image from "@/assets/TDC_image.svg";

const Header = () => {
  const navigate = useNavigate();
  const { userId, userName, setUserFromStorage, setUser } = useUserStore();

  useEffect(() => {
    setUserFromStorage();
  }, [setUserFromStorage]);

  const handleLogout = () => {
    localStorage.removeItem("auth-storage");
    setUser(0, "");
    navigate("/");
  };

  return (
    <div className="flex items-center justify-between px-10 py-6 bg-primary text-white border-b border-white/20">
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

      <div className="flex items-center gap-8 pr-6">
        {userId !== 0 ? (
          <>
            <button
              onClick={() => navigate("/profile")}
              className="hover:underline"
            >
              <div className="flex items-center">
                <img
                  src={TDC_image}
                  style={{
                    width: "40px",
                    height: "40px",
                    padding: "4px",
                  }}
                  alt="Logo"
                />
                <span className="text-white">{userName}</span>
              </div>
            </button>

            <button
              onClick={handleLogout}
              className="text-white hover:underline"
            >
              로그아웃
            </button>
          </>
        ) : (
          <button
            onClick={() => navigate("/signup")}
            className="text-white hover:underline"
          >
            회원가입
          </button>
        )}
      </div>
    </div>
  );
};

export default Header;

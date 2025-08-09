// import { useGoogleLogin } from "@react-oauth/google";
// import { Button } from "@/components/ui/button";
// import { FcGoogle } from "react-icons/fc";
// import { useNavigate } from "react-router-dom";

const GoogleLoginButton = () => {
  const { isLoading, handleGoogleLogin } = useGoogleAuth();

  return (
    <Button
      className="flex w-full items-center justify-center gap-2 rounded-md bg-point-200 text-sm font-medium text-white transition-colors duration-300 hover:bg-point-200/90 disabled:opacity-50"
      onClick={handleGoogleLogin}
      disabled={isLoading}
    >
      <FcGoogle size={20} />
      {isLoading ? "로그인 중..." : "구글 계정으로 로그인"}
    </Button>
  );
};

export default GoogleLoginButton;

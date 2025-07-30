import logo from "@/assets/logo.png";

const LogoHeader = () => {
  return (
    <div className="bg-foreground text-background p-3 h-10 w-full flex justify-center items-center">
      <img src={logo} style={{ width: "36px", height: "36px" }}></img>
      <span>거북이 탐정과 사건파일 - 바다거북스프 온라인</span>
    </div>
  );
};

export default LogoHeader;

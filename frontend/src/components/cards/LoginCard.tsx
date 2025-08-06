import {
  Card,
  CardDescription,
  CardAction,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import GoogleLoginButton from "../buttons/GoogleLoginButton";

const LoginCard = () => {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>소셜 로그인</CardTitle>
        <CardDescription>게임을 시작하려면 로그인하세요.</CardDescription>
      </CardHeader>
      <CardAction>
        {/* <Button variant="outline" className="w-full">
          카카오톡 로그인
        </Button> */}
        <GoogleLoginButton />
      </CardAction>
    </Card>
  );
};

export default LoginCard;

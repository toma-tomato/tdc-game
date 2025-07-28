import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const LoginCard = () => {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>소셜 로그인</CardTitle>
        <CardDescription>게임을 시작하려면 로그인하세요.</CardDescription>
        {/* <CardAction>
          <Button variant="link">로그인</Button>
        </CardAction> */}
      </CardHeader>
      {/* <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent> */}
      <CardFooter className="flex-col gap-2">
        <Button variant="outline" className="w-full">
          카카오톡 로그인
        </Button>
        <Button variant="default" className="w-full">
          구글 로그인
        </Button>
      </CardFooter>
    </Card>
  );
};

export default LoginCard;

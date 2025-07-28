import LoginCard from "@/components/cards/LoginCard";

const AuthTemplate = () => {
  return (
    <div className="grid h-48 grid-cols-2 place-content-center-safe gap-4">
      <LoginCard></LoginCard>
    </div>
  );
};

export default AuthTemplate;

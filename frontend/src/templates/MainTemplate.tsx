import MainCard from "@/components/cards/MainCard";

const MainTemplate = () => {
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <MainCard></MainCard>
      <MainCard></MainCard>
      <MainCard></MainCard>
    </div>
  );
};

export default MainTemplate;

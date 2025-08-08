interface BaseLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
}

const BaseLayout = ({ children, showHeader = false }: BaseLayoutProps) => {
  return (
    <div className="min-h-screen bg-primary">
      {showHeader && (
        <header className="w-full">
          {/* 헤더 컴포넌트가 여기에 들어갈 예정 */}
        </header>
      )}
      <main className="max-w-[1440px] mx-auto px-4">{children}</main>
    </div>
  );
};

export default BaseLayout;

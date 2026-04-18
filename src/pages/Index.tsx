import { lazy, Suspense } from "react";
import { useUser } from "@/contexts/UserContext";

const LandingPage = lazy(() => import("./LandingPage"));
const DashboardPage = lazy(() => import("./DashboardPage"));

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="h-8 w-8 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  );
}

const Index = () => {
  const { currentUser } = useUser();
  return (
    <Suspense fallback={<LoadingFallback />}>
      {currentUser ? <DashboardPage /> : <LandingPage />}
    </Suspense>
  );
};

export default Index;

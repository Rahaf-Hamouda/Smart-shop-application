import { useEffect, useState } from "react";
import { useUser } from "@/contexts/UserContext";
import { Navbar } from "@/components/Navbar";
import { UserInfoCard } from "@/components/UserInfoCard";
import { RecommendationSection } from "@/components/RecommendationSection";
import {
  fetchCategoryRecommendations,
  fetchOptimizedRecommendations,
} from "@/services/api";
import type { Product } from "@/data/mockData";
import { categoryNameAr, countryNameAr } from "@/data/mockData";
import { Layers, Sparkles } from "lucide-react";

export default function DashboardPage() {
  const { currentUser } = useUser();
  const [categoryRecs, setCategoryRecs] = useState<{ products: Product[]; category: string }>({ products: [], category: "" });
  const [optimizedRecs, setOptimizedRecs] = useState<Product[]>([]);
  const [loading, setLoading] = useState({ category: true, optimized: false });
  const [showOptimized, setShowOptimized] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    const uid = currentUser.user_id;

    fetchCategoryRecommendations(uid).then((r) => {
      setCategoryRecs(r);
      setLoading((l) => ({ ...l, category: false }));
    });
  }, [currentUser]);

  const handleOptimizeRecommendations = () => {
    if (optimizedRecs.length > 0) {
      setShowOptimized(!showOptimized);
      return;
    }
    setLoading((l) => ({ ...l, optimized: true }));
    fetchOptimizedRecommendations(currentUser.user_id).then((r) => {
      setOptimizedRecs(r);
      setLoading((l) => ({ ...l, optimized: false }));
      setShowOptimized(true);
    });
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 py-6 max-w-6xl" role="main" aria-label="لوحة التوصيات">
        <UserInfoCard user={currentUser} />

        <div className="mb-6 flex justify-center">
          <button
            onClick={handleOptimizeRecommendations}
            disabled={loading.optimized}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Sparkles className="h-5 w-5" />
            {loading.optimized ? "جاري تحسين التوصيات..." : showOptimized ? "إخفاء التوصيات المحسنة" : "تحسين التوصيات"}
          </button>
        </div>

        {showOptimized && (
          <RecommendationSection
            title="توصيات محسّنة لك"
            subtitle="5 منتجات مخصصة بناءً على ميزانيتك، اهتماماتك، وتفاعلاتك"
            products={optimizedRecs}
            loading={loading.optimized}
            icon={<Sparkles className="h-5 w-5" />}
          />
        )}

        <RecommendationSection
          title="لأنك مهتم بهذه الفئة"
          subtitle={`نوصيك بهذه المنتجات لأنك أبديت اهتماماً بـ ${categoryNameAr[categoryRecs.category] || categoryRecs.category}`}
          products={categoryRecs.products}
          loading={loading.category}
          icon={<Layers className="h-5 w-5" />}
        />
      </main>

      <footer className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        <div className="space-y-1">
          <p className="font-semibold text-foreground">Smart Shop — نظام توصيات ذكي</p>
          <p>BIA601_S25 © {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}

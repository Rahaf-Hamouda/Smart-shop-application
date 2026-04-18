import type { Product } from "@/data/mockData";
import { ProductCard } from "./ProductCard";

interface RecommendationSectionProps {
  title: string;
  subtitle: string;
  products: Product[];
  loading?: boolean;
  icon?: React.ReactNode;
}

function SkeletonCard() {
  return (
    <div className="bg-card rounded-lg border border-border p-4 animate-pulse-soft">
      <div className="h-4 w-20 bg-muted rounded mb-3" />
      <div className="h-5 w-3/4 bg-muted rounded mb-1" />
      <div className="h-3 w-12 bg-muted rounded mb-3" />
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="h-3.5 w-3.5 bg-muted rounded" />
        ))}
      </div>
      <div className="h-6 w-16 bg-muted rounded mb-3" />
      <div className="h-9 w-full bg-muted rounded" />
    </div>
  );
}

export function RecommendationSection({ title, subtitle, products, loading, icon }: RecommendationSectionProps) {
  return (
    <section className="mb-10">
      <div className="flex items-start gap-3 mb-1">
        {icon && <span className="text-primary mt-0.5">{icon}</span>}
        <div>
          <h2 className="text-xl font-bold text-foreground">{title}</h2>
          <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
        {loading
          ? Array.from({ length: 4 }, (_, i) => <SkeletonCard key={i} />)
          : products.map((p, i) => (
              <ProductCard key={p.product_id} product={p} index={i} />
            ))}
        {!loading && products.length === 0 && (
          <p className="text-muted-foreground col-span-full text-center py-8">
            لا توجد توصيات متاحة حالياً
          </p>
        )}
      </div>
    </section>
  );
}

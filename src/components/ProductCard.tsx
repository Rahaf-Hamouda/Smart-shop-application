import { Star } from "lucide-react";
import type { Product } from "@/data/mockData";
import { categoryNameAr } from "@/data/mockData";
import { useState } from "react";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    toast.success(`تمت إضافة المنتج #${product.product_id} إلى السلة`);
    setTimeout(() => setAdded(false), 2000);
  };

  const fullStars = Math.floor(product.avgRating);
  const hasHalf = product.avgRating - fullStars >= 0.5;
  const catAr = categoryNameAr[product.category] || product.category;

  return (
    <div
      className="group bg-card rounded-lg border border-border p-4 card-hover animate-fade-in flex flex-col"
      style={{ animationDelay: `${index * 80}ms`, opacity: 0 }}
      role="article"
      aria-label={`منتج ${catAr} رقم ${product.product_id}`}
    >
      <span className="inline-block self-start text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full mb-3">
        {catAr}
      </span>

      <h3 className="font-semibold text-card-foreground text-base mb-1 leading-tight">
        {catAr} #{product.product_id}
      </h3>

      <p className="text-xs text-muted-foreground mb-3">
        Product ID: {product.product_id}
      </p>

      <div className="flex items-center gap-1 mb-3" aria-label={`تقييم ${product.avgRating} من 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${
              i < fullStars
                ? "fill-warning text-warning"
                : i === fullStars && hasHalf
                ? "fill-warning/50 text-warning"
                : "text-muted"
            }`}
          />
        ))}
        <span className="text-xs text-muted-foreground mr-1">
          ({product.ratingCount})
        </span>
      </div>

      <div className="mt-auto">
        <p className="text-lg font-bold text-foreground mb-3">
          {product.price.toLocaleString()} ل.س
        </p>

        <button
          onClick={handleAddToCart}
          disabled={added}
          className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
            added
              ? "bg-success text-success-foreground"
              : "bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.98]"
          }`}
          aria-label={added ? "تمت الإضافة إلى السلة" : "إضافة إلى السلة"}
        >
          {added ? "✓ تمت الإضافة" : "إضافة إلى السلة"}
        </button>
      </div>
    </div>
  );
}

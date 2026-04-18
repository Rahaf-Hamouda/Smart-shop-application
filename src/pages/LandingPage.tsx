import { useState } from "react";
import { useUser } from "@/contexts/UserContext";
import { getUserById } from "@/services/recommendationService";
import { ShoppingBag, Sparkles, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function LandingPage() {
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const { setCurrentUser } = useUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = parseInt(userId);
    if (isNaN(id) || id < 1 || id > 1000) {
      toast.error("يرجى إدخال رقم مستخدم صالح (1-1000)");
      return;
    }
    setLoading(true);
    const user = await getUserById(id);
    setLoading(false);
    if (user) {
      setCurrentUser(user);
    } else {
      toast.error("المستخدم غير موجود");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-background">
      <div className="text-center max-w-md w-full animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          SmartShop
        </h1>
        <div className="flex items-center justify-center gap-1.5 mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            نظام توصيات ذكي
          </span>
        </div>
        <p className="text-muted-foreground text-lg mb-8">
          اكتشف منتجات مخصصة لك 
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="userId" className="block text-sm font-medium text-foreground mb-1.5 text-right">
              معرّف المستخدم (User ID)
            </label>
            <input
              id="userId"
              type="number"
              min={1}
              max={1000}
              placeholder="أدخل رقماً بين 1 و 1000"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-center text-lg"
              dir="ltr"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !userId}
            className="w-full py-3 px-4 rounded-lg bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="inline-block h-5 w-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : (
              <>
                ابدأ التوصيات
                <ArrowLeft className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-xs text-muted-foreground mt-6">
          BIA601_S25 — مشروع خوارزميات ذكية
        </p>
      </div>
    </div>
  );
}

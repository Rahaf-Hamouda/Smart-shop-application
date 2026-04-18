import { Eye, MousePointer, ShoppingCart, MapPin, Calendar } from "lucide-react";
import type { UserProfile } from "@/services/recommendationService";
import { countryNameAr } from "@/data/mockData";

interface UserInfoCardProps {
  user: UserProfile;
}

export function UserInfoCard({ user }: UserInfoCardProps) {
  const stats = [
    { label: "المشاهدات", value: user.views, icon: Eye, color: "text-info" },
    { label: "النقرات", value: user.clicks, icon: MousePointer, color: "text-warning" },
    { label: "المشتريات", value: user.purchases, icon: ShoppingCart, color: "text-success" },
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-5 mb-8 animate-fade-in">
      <h2 className="text-lg font-bold text-foreground mb-4">معلومات المستخدم</h2>
      <div className="flex flex-wrap gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          العمر: <span className="text-foreground font-medium">{user.age} سنة</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          الدولة: <span className="text-foreground font-medium">{countryNameAr[user.country] || user.country}</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-muted/50 rounded-md p-3 text-center">
            <s.icon className={`h-5 w-5 mx-auto mb-1 ${s.color}`} />
            <p className="text-xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

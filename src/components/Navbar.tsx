import { useUser } from "@/contexts/UserContext";
import { LogOut, User, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const { currentUser, setCurrentUser } = useUser();
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border" role="banner">
      <nav className="container flex items-center justify-between h-14 px-4" aria-label="التنقل الرئيسي">
        <div className="flex items-center gap-3">
          <span className="text-xs bg-primary/15 text-primary px-2.5 py-0.5 rounded-full font-semibold hidden sm:inline border border-primary/20">
            AI Recommendations
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {currentUser && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm">
                <User className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <span className="text-foreground font-medium">
                  User #{currentUser.user_id}
                </span>
                <span className="text-muted-foreground hidden sm:inline">
                  • {currentUser.country}
                </span>
              </div>
              <button
                onClick={() => setCurrentUser(null)}
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-md hover:bg-muted"
                aria-label="تغيير المستخدم"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">تغيير</span>
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

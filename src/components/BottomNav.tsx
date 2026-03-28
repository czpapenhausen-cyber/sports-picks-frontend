"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusCircle, Trophy, History } from "lucide-react";

export function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: "Picks", path: "/picks", icon: Home },
    { label: "Log Bet", path: "/log-bet", icon: PlusCircle },
    { label: "Leaderboard", path: "/leaderboard", icon: Trophy },
    { label: "History", path: "/history", icon: History },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-background border-t border-border z-50 pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          // Highlight active tab
          const isActive = pathname?.startsWith(item.path);
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon size={24} className={isActive ? "fill-primary/20" : ""} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

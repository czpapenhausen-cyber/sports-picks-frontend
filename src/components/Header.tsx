import Link from "next/link";
import { Trophy } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pt-[env(safe-area-inset-top)]">
      <div className="container flex h-14 items-center px-4">
        <Link href="/picks" className="flex flex-1 items-center space-x-2 justify-center sm:justify-start">
          <Trophy className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg tracking-tight">Sports Picks</span>
        </Link>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coins, History, Home, Settings, Sparkles, Target } from "lucide-react";

import { NumberTicker } from "@/components/ui/number-ticker";
import { useUser } from "@/hooks/use-user";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/missions", label: "Misi", icon: Target },
  { href: "/history", label: "Riwayat", icon: History },
  { href: "/admin/prizes", label: "Admin", icon: Settings },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { points } = useUser();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="size-4" />
          </span>
          <span className="hidden font-heading text-lg font-bold tracking-tight sm:inline">
            Spin Rewards
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1.5 shadow-sm">
            <Coins className="size-4 text-primary" />
            <NumberTicker
              value={points}
              className="text-sm font-bold text-foreground"
            />
            <span className="hidden text-sm text-muted-foreground sm:inline">
              poin
            </span>
          </div>

          <nav className="flex items-center gap-0.5 rounded-full border border-border bg-card/70 p-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  <span className="hidden md:inline">{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

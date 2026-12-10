"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck2, Compass, MapPin, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_ITEMS = [
  { href: "/", label: "Games", icon: Compass },
  { href: "/host", label: "List a turf", icon: PlusCircle },
  { href: "/my-games", label: "My games", icon: CalendarCheck2 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-base text-ink">
      <header className="sticky top-0 z-30 border-b border-border bg-base/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-sticker-ink bg-football font-display text-lg font-extrabold text-sticker-ink shadow-[2px_2px_0_0_var(--color-sticker-ink)]">
              T
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight">
                Turf Split
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted">
                <MapPin className="h-3 w-3 text-accent-blue" aria-hidden="true" />
                Kota, RJ
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1.5 sm:flex"
          >
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue",
                    active
                      ? "bg-ink text-base"
                      : "text-ink-muted hover:bg-surface-muted hover:text-ink"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-4 pb-24 sm:pb-10">
        {children}
      </main>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md sm:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 px-2 py-1.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl px-2 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue",
                  active
                    ? "bg-surface-muted text-ink"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5",
                    active ? "text-football-ink" : "text-ink-muted"
                  )}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

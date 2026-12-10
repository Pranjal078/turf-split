"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck2, Compass, MapPin, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_ITEMS = [
  { href: "/", label: "Games", icon: Compass },
  { href: "/host", label: "Host", icon: PlusCircle },
  { href: "/my-games", label: "My games", icon: CalendarCheck2 },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" || pathname.startsWith("/games") : pathname.startsWith(href);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-base text-ink">
      <header className="sticky top-0 z-30 border-b border-border bg-base/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-5 py-2.5">
          <Link
            href="/"
            className="rounded-md py-2 text-lg font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Turf Split
          </Link>

          {/* The active tab depends on the URL, which is only known per
              request, so the nav fills in after load with nothing active. */}
          <Suspense fallback={<DesktopNav pathname="" />}>
            <CurrentDesktopNav />
          </Suspense>

          <div className="flex items-center gap-2">
            <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border px-3 text-sm font-medium">
              <MapPin className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              Kota
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 pt-5 pb-28 sm:pb-12">
        {/* Pages read today's date and saved games in the browser, so they
            render after load. The skeleton shows until then. */}
        <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
      </main>

      <Suspense fallback={<MobileNav pathname="" />}>
        <CurrentMobileNav />
      </Suspense>
    </div>
  );
}

function PageSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      <div className="h-8 w-48 rounded-lg bg-surface-muted" />
      <div className="h-11 rounded-xl bg-surface-muted" />
      <div className="h-20 rounded-2xl bg-surface-muted" />
      <div className="h-20 rounded-2xl bg-surface-muted" />
      <div className="h-20 rounded-2xl bg-surface-muted" />
    </div>
  );
}

function CurrentDesktopNav() {
  return <DesktopNav pathname={usePathname()} />;
}

function CurrentMobileNav() {
  return <MobileNav pathname={usePathname()} />;
}

function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-1 sm:flex"
    >
      {NAV_ITEMS.map(({ href, label }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              active
                ? "bg-surface-muted font-semibold text-ink"
                : "font-medium text-ink-muted hover:text-ink"
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileNav({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-base pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-3">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus",
                active
                  ? "font-semibold text-ink"
                  : "font-medium text-ink-muted hover:text-ink"
              )}
            >
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

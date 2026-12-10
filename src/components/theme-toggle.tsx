"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Scheme = "light" | "dark";

function getSystemScheme(): Scheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getEffectiveScheme(): Scheme {
  if (typeof document === "undefined") return "light";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute("content");
  if (content === "light" || content === "dark") return content;
  return getSystemScheme();
}

export function ThemeToggle() {
  const [renderedScheme, setRenderedScheme] = useState<Scheme>("light");

  useEffect(() => {
    // The scheme is only known in the browser, so read it after mount to
    // keep the server and first client render the same.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRenderedScheme(getEffectiveScheme());

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setRenderedScheme(getEffectiveScheme());
    mq.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = () => {
    const current = getEffectiveScheme();
    const target: Scheme = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        meta?.setAttribute("content", "light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        meta?.setAttribute("content", target);
      }
    } catch {
      meta?.setAttribute("content", target);
    }

    setRenderedScheme(target);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        renderedScheme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-transparent text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus cursor-pointer"
    >
      {renderedScheme === "dark" ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}

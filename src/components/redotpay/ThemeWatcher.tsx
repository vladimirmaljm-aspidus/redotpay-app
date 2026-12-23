"use client";

import { useEffect } from "react";

/**
 * Follows the system appearance live, exactly like the original app:
 * white UI while the phone is in light mode (day), black UI while in
 * dark mode (night). Reacts immediately when the user (or the daily
 * automatic schedule) flips the system theme — no reload needed.
 */
export function ThemeWatcher() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    const apply = (dark: boolean) => {
      const el = document.documentElement;
      el.classList.toggle("dark", dark);
      // iOS standalone status bar: transparent over content at night,
      // opaque white bar with dark clock during the day.
      const sb = document.querySelector(
        'meta[name="apple-mobile-web-app-status-bar-style"]'
      );
      if (sb) {
        sb.setAttribute("content", dark ? "black-translucent" : "default");
      }
    };

    apply(mq.matches);

    const onChange = (e: MediaQueryListEvent) => apply(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";

/**
 * Follows the system appearance live, exactly like the original app
 * (and Instagram): white UI while the phone is in light mode (day),
 * black UI while in dark mode (night). Reacts immediately when the
 * user — or the phone's automatic day/night schedule (sunset/sunrise,
 * the "menja se vreme" switch) — flips the system theme.
 *
 * Robustness: some embedded webviews don't fire the `change` event on
 * the media query, so we also re-check every 30 s and every time the
 * PWA becomes visible again (returning from background). That way the
 * theme always catches up with the daily schedule, no reload needed.
 */
export function ThemeWatcher() {
  useEffect(() => {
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
      // (theme-color is handled by the two media-scoped metas in the
      // layout — they follow prefers-color-scheme automatically.)
    };

    const recheck = () => {
      try {
        apply(window.matchMedia("(prefers-color-scheme: dark)").matches);
      } catch {
        /* matchMedia unavailable — keep current theme */
      }
    };

    // Initial sync + live listener.
    let mq: MediaQueryList | null = null;
    try {
      mq = window.matchMedia("(prefers-color-scheme: dark)");
    } catch {
      mq = null;
    }
    recheck();

    const onChange = (e: MediaQueryListEvent) => apply(e.matches);
    mq?.addEventListener?.("change", onChange);

    // Safety nets for scheduled day/night flips.
    const interval = setInterval(recheck, 30_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") recheck();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      mq?.removeEventListener?.("change", onChange);
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return null;
}

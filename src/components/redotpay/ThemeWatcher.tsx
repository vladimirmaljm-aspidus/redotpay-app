"use client";

import { useEffect } from "react";

/* ============================================================
   Automatic theme — follows the phone's appearance AND the
   time of day (like Instagram / the original app):
   • Daytime (07:00–19:00 local): follow the system appearance.
   • Nighttime (19:00–07:00 local): always dark.
   Reacts instantly to system flips, re-checks every 30 s and
   whenever the PWA becomes visible again, so the daily
   light→dark→light cycle keeps working without a reload.
   ============================================================ */

/** Local hour → is it "night" (dark UI)? */
function isNight(d = new Date()): boolean {
  const h = d.getHours();
  return h >= 19 || h < 7;
}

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
        // Night always wins; during the day we mirror the system
        // appearance (phone in dark mode → app dark, like 9:50 AM
        // in the reference screenshots).
        const systemDark = window.matchMedia(
          "(prefers-color-scheme: dark)"
        ).matches;
        apply(isNight() || systemDark);
      } catch {
        // matchMedia unavailable — fall back to the time-based theme
        apply(isNight());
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

    const onChange = () => recheck();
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

"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* ============================================================
   Pull-to-refresh — the RedotPay loader from the original app.

   The indicator is the STANDALONE RedotPay letterform ("R" mark,
   no box). The letter starts in a vivid amber and the brand red
   FILLS IT UP from the bottom, like liquid rising inside the
   glyph:
     • while pulling — the red level follows the finger progress
     • while loading — the fill runs in a loop (fill → hold →
       fade → refill) until the data arrives
   Nothing rotates and there is no circular sweep — the letter
   itself fills, exactly like the reference app.
   ============================================================ */

const THRESHOLD = 70; // indicator px needed to trigger the refresh
const MAX_PULL = 110; // hard cap on indicator travel
const DAMPING = 0.6; // finger travel → indicator travel
const MIN_LOAD_MS = 1500; // keep the mark looping at least one full fill cycle
const MARK = 30; // letter size in px
const FILL_LOOP_MS = 1250; // one amber → red fill cycle while loading
const R_BASE = "#F29900"; // vivid start color (brand amber)
const R_RED = "#EB0028"; // fill color (brand red)

export function PullToRefresh({
  onRefresh,
  children,
  className,
  safeTop = false,
}: {
  onRefresh: () => Promise<void> | void;
  children: React.ReactNode;
  className?: string;
  /** Reserve the notch safe-area inside the indicator slot (tab container). */
  safeTop?: boolean;
}) {
  const [pull, setPull] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [settling, setSettling] = useState(false);

  const scroller = useRef<HTMLDivElement>(null);
  const gesture = useRef({ startY: 0, tracking: false, engaged: false });
  const pullRef = useRef(0);
  const refreshingRef = useRef(false);
  const settlingRef = useRef(false);
  const onRefreshRef = useRef(onRefresh);

  // keep the latest callback available to the native touch listeners
  useEffect(() => {
    onRefreshRef.current = onRefresh;
  }, [onRefresh]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const apply = (v: number) => {
      pullRef.current = v;
      setPull(v);
    };

    /* Release past the threshold → run the refresh with the fill loop. */
    const begin = async () => {
      if (refreshingRef.current) return;
      refreshingRef.current = true;
      setRefreshing(true);
      setSettling(true);
      settlingRef.current = true;
      apply(THRESHOLD);
      const startedAt = Date.now();
      try {
        await onRefreshRef.current?.();
      } catch {
        /* keep the UI calm — next pull retries */
      }
      const elapsed = Date.now() - startedAt;
      if (elapsed < MIN_LOAD_MS) {
        await new Promise((r) => setTimeout(r, MIN_LOAD_MS - elapsed));
      }
      refreshingRef.current = false;
      setRefreshing(false);
      apply(0);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (refreshingRef.current) return;
      if (el.scrollTop > 2) {
        gesture.current.tracking = false;
        return;
      }
      gesture.current.tracking = true;
      gesture.current.engaged = false;
      gesture.current.startY = e.touches[0].clientY;
      // the finger drives the height again — disable the settle animation
      if (settlingRef.current) {
        settlingRef.current = false;
        setSettling(false);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const g = gesture.current;
      if (!g.tracking || refreshingRef.current) return;
      const dy = e.touches[0].clientY - g.startY;
      if (!g.engaged) {
        if (dy > 10 && el.scrollTop <= 2) g.engaged = true;
        else if (dy < -10) {
          g.tracking = false;
          return;
        } else return;
      }
      if (g.engaged) {
        // block the native rubber-band / page refresh while pulling
        e.preventDefault();
        apply(Math.max(0, Math.min(dy * DAMPING, MAX_PULL)));
      }
    };

    const onTouchEnd = () => {
      const g = gesture.current;
      if (!g.tracking) return;
      g.tracking = false;
      if (!g.engaged) return;
      g.engaged = false;
      if (pullRef.current >= THRESHOLD) {
        begin();
      } else {
        settlingRef.current = true;
        setSettling(true);
        apply(0);
      }
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  const progress = Math.min(pull / THRESHOLD, 1);

  return (
    <div
      ref={scroller}
      className={cn(
        "hide-scrollbar relative h-full overflow-y-auto overscroll-contain",
        className
      )}
    >
      {/* ---------- Indicator: the standalone R letter, amber → red fill ---------- */}
      <div
        aria-hidden="true"
        className="flex shrink-0 items-end justify-center overflow-hidden"
        style={{
          height: safeTop
            ? `calc(env(safe-area-inset-top, 0px) + ${pull}px)`
            : `${pull}px`,
          transition: settling
            ? "height 240ms cubic-bezier(0.16, 1, 0.3, 1)"
            : "none",
        }}
      >
        <div
          className="pb-3"
          style={{
            opacity: refreshing ? 1 : Math.min(progress * 1.8, 1),
            transition: settling ? "opacity 240ms linear" : "none",
          }}
        >
          <span
            className="relative block select-none"
            style={{ width: MARK, height: MARK }}
          >
            {/* base — the whole letter in vivid amber (unfilled state) */}
            <span
              className="rdp-r-glyph absolute inset-0 block"
              style={{ background: R_BASE }}
            />
            {/* fill — the brand red rising from the bottom of the letter */}
            <span
              className={cn(
                "rdp-r-glyph absolute inset-0 block",
                refreshing && "rdp-r-fill-loop"
              )}
              style={{
                background: R_RED,
                // while pulling, the red level follows the finger;
                // while loading the keyframe loop drives it instead
                clipPath: refreshing
                  ? undefined
                  : `inset(${(1 - progress) * 100}% 0 0 0)`,
                opacity: progress < 0.02 ? 0 : 1,
              }}
            />
          </span>
        </div>
      </div>

      {children}
    </div>
  );
}

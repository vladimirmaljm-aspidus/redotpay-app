"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* ============================================================
   Pull-to-refresh — the RedotPay loader from the original app.
   Dragging the page down reveals the small rounded-square brand
   mark. It sits GRAY and fills with brand red in a circular
   (clockwise, from 12 o'clock) sweep:
     • while pulling  — the sweep follows the finger progress
     • while loading  — the sweep loops (gray → red → fade → again)
   The mark itself never rotates; only the red fill travels
   around it, exactly like the reference app.
   ============================================================ */

const THRESHOLD = 70; // indicator px needed to trigger the refresh
const MAX_PULL = 110; // hard cap on indicator travel
const DAMPING = 0.6; // finger travel → indicator travel
const MIN_LOAD_MS = 1250; // keep the mark looping at least one full fill cycle
const LOOP_MS = 1250; // one gray → red fill revolution
const MARK = 28; // mark size in px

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
  const [sweep, setSweep] = useState(0); // red fill angle, 0–360deg
  const [fade, setFade] = useState(1); // red-layer opacity (cycle reset)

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

  /* Loading loop — the red fill sweeps around the gray mark:
     0° → 360° (ease-out), quick fade, then it starts over. */
  useEffect(() => {
    if (!refreshing) return;
    let raf = 0;
    const t0 = performance.now();
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const tick = (now: number) => {
      const t = ((now - t0) % LOOP_MS) / LOOP_MS;
      setSweep(360 * easeOut(t));
      setFade(t > 0.86 ? Math.max(0, (1 - t) / 0.14) : 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [refreshing]);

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
      setSweep(0);
      setFade(1);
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
  // finger-driven sweep while pulling; the loop drives it while loading
  const angle = refreshing ? sweep : progress * 360;
  const redOpacity = refreshing ? fade : 1;
  const mask = `conic-gradient(from 0deg, #000 0deg, #000 ${angle}deg, transparent ${angle}deg)`;

  return (
    <div
      ref={scroller}
      className={cn(
        "hide-scrollbar relative h-full overflow-y-auto overscroll-contain",
        className
      )}
    >
      {/* ---------- Indicator: the RedotPay mark, gray → red fill ---------- */}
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
            {/* base — the brand mark in neutral gray (unfilled state) */}
            <img
              src="/brand/p-mark.png"
              alt=""
              width={MARK}
              height={MARK}
              draggable={false}
              className="absolute inset-0 h-full w-full"
              style={{ filter: "grayscale(1) brightness(2.6)" }}
            />
            {/* fill — the red mark revealed by the circular sweep */}
            <span
              className="absolute inset-0 block"
              style={{
                opacity: angle < 2 ? 0 : redOpacity,
                WebkitMaskImage: mask,
                maskImage: mask,
              }}
            >
              <img
                src="/brand/p-mark.png"
                alt=""
                width={MARK}
                height={MARK}
                draggable={false}
                className="h-full w-full select-none"
              />
            </span>
          </span>
        </div>
      </div>

      {children}
    </div>
  );
}

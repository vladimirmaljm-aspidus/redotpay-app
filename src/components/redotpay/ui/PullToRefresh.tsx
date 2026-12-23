"use client";

import { useEffect, useRef, useState } from "react";
import { PMark } from "../brand";
import { cn } from "@/lib/utils";

/* ============================================================
   Pull-to-refresh — the RedotPay "P" mark detail from the
   original app: drag the page down and the small red mark
   rotates into view; release past the threshold and it spins
   while the data reloads, then fades away.
   ============================================================ */

const THRESHOLD = 70; // indicator px needed to trigger the refresh
const MAX_PULL = 110; // hard cap on indicator travel
const DAMPING = 0.6; // finger travel → indicator travel
const MIN_SPIN_MS = 900; // keep the mark visible at least this long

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

    /* Release past the threshold → run the refresh with a spinning mark. */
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
      if (elapsed < MIN_SPIN_MS) {
        await new Promise((r) => setTimeout(r, MIN_SPIN_MS - elapsed));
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
      {/* ---------- Indicator: the RedotPay P mark ---------- */}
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
            transform: refreshing ? undefined : `rotate(${progress * 360}deg)`,
            transition: settling ? "opacity 240ms linear" : "none",
          }}
        >
          {refreshing ? (
            <span className="rdp-spin block">
              <PMark size={26} />
            </span>
          ) : (
            <PMark size={26} />
          )}
        </div>
      </div>

      {children}
    </div>
  );
}

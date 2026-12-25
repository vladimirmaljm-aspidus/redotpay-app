"use client";

import { useEffect, useRef, useState } from "react";
import { useRdp } from "@/lib/redotpay/store";
import type { ScreenId } from "@/lib/redotpay/types";
import { BottomNav } from "./BottomNav";
import { HomeScreen } from "./screens/HomeScreen";
import { CardsScreen } from "./screens/CardsScreen";
import { TransactionsScreen } from "./screens/TransactionsScreen";
import { TxDetailScreen } from "./screens/TxDetailScreen";
import { DepositDetailScreen } from "./screens/DepositDetailScreen";
import { CryptoDetailScreen } from "./screens/CryptoDetailScreen";
import { NotificationsScreen } from "./screens/NotificationsScreen";
import { UnderReviewScreen } from "./screens/UnderReviewScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { PasscodeScreen } from "./screens/PasscodeScreen";
import {
  TicketsScreen,
  TicketDetailScreen,
  TicketStatusScreen,
} from "./screens/TicketsScreens";
import { PullToRefresh } from "./ui/PullToRefresh";
import {
  SendScreen,
  ReceiveScreen,
  ScanScreen,
  MoreScreen,
  DepositScreen,
  InviteScreen,
  BankTransferScreen,
} from "./screens/SmallScreens";
import {
  RecipientsScreen,
  AssetsScreen,
  AssetDetailScreen,
  TradeScreen,
} from "./screens/TabScreens";
import { cn } from "@/lib/utils";

/** Root client shell: splash → tabs + stacked screens. */
export function RedotPayApp() {
  const loading = useRdp((s) => s.loading);
  const bootstrap = useRdp((s) => s.bootstrap);
  const refresh = useRdp((s) => s.refresh);
  const tab = useRdp((s) => s.tab);
  const screen = useRdp((s) => s.screen);
  const toast = useRdp((s) => s.toast);
  const clearToast = useRdp((s) => s.clearToast);
  const unlocked = useRdp((s) => s.unlocked);
  const [splash, setSplash] = useState(true);

  const frameRef = useRef<HTMLDivElement>(null);
  /** Horizontal offset of the stacked-screen layer while an iOS-style
   *  swipe-back gesture is in progress (px). 0 = resting. */
  const [swipeX, setSwipeX] = useState(0);
  /** Whether the layer should animate (snap back / slide out). */
  const [swipeAnim, setSwipeAnim] = useState(false);
  /** Screen revealed underneath the layer being dragged away — captured
   *  from the back stack when the gesture turns horizontal, so the drag
   *  peels the current screen off the PREVIOUS screen like on iOS. */
  const [previewScreen, setPreviewScreen] = useState<ScreenId | null>(null);
  /** Suppress enter animations for one frame after a committed swipe so
   *  the previous screen settles in place without a fade flicker. */
  const [noAnim, setNoAnim] = useState(false);

  // Fetch data on mount.
  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  // Stay unlocked across reloads within the same browser session
  // (the lock re-arms when the PWA/tab is fully closed, like the
  // original app's biometric re-lock).
  useEffect(() => {
    try {
      if (sessionStorage.getItem("rdp-unlocked") === "1") {
        useRdp.setState({ unlocked: true });
      }
    } catch {
      /* storage unavailable — always ask for the passcode */
    }
  }, []);

  // Restore the saved display currency (AED / USD / EUR) across
  // reloads — the real app remembers it at the account level.
  useEffect(() => {
    try {
      const saved = localStorage.getItem("rdp-currency");
      if (saved === "AED" || saved === "USD" || saved === "EUR") {
        useRdp.setState({ homeCurrency: saved });
      }
    } catch {
      /* storage unavailable — default AED */
    }
  }, []);

  // Splash for ~1.4s on first load.
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1400);
    return () => clearTimeout(t);
  }, []);

  /* ------------------------------------------------------------
     iOS-style swipe-back gesture: touch starting near the LEFT
     edge of the phone frame, dragged to the right, drags the
     stacked screen with the finger and pops ONE step back when
     released past the threshold (like the native iPhone gesture).
     ------------------------------------------------------------ */
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const EDGE = 44; // gesture must start within 44px of the left edge
    const THRESHOLD = 78; // px dragged before committing the back
    let x0 = 0, y0 = 0, t0 = 0, fromEdge = false, horizontal = false, dx = 0;

    const onEnd = () => {
      if (!fromEdge) return;
      const dt = Math.max(Date.now() - t0, 1);
      const velocity = dx / dt; // px per ms
      if (horizontal && (dx > THRESHOLD || velocity > 0.45)) {
        // Commit: slide the layer fully out, then pop the stack and let
        // the previous screen take its place without a fade flicker.
        setSwipeAnim(true);
        setSwipeX(460);
        window.setTimeout(() => {
          setNoAnim(true);
          useRdp.getState().goBack();
          setSwipeAnim(false);
          setSwipeX(0);
          setPreviewScreen(null);
          window.setTimeout(() => setNoAnim(false), 350);
        }, 200);
      } else if (horizontal) {
        // Not far enough — spring back.
        setSwipeAnim(true);
        setSwipeX(0);
        window.setTimeout(() => setPreviewScreen(null), 240);
      }
      fromEdge = false;
      horizontal = false;
      dx = 0;
    };

    const onStart = (e: TouchEvent) => {
      const st = useRdp.getState();
      // Only on a stacked screen, once unlocked (never on the passcode lock).
      if (!st.screen || !st.unlocked) return;
      const rect = frame.getBoundingClientRect();
      const t = e.touches[0];
      x0 = t.clientX - rect.left;
      y0 = t.clientY - rect.top;
      t0 = Date.now();
      fromEdge = x0 <= EDGE;
      horizontal = false;
      dx = 0;
      if (fromEdge) setSwipeAnim(false);
    };

    const onMove = (e: TouchEvent) => {
      if (!fromEdge || !useRdp.getState().screen) return;
      const rect = frame.getBoundingClientRect();
      const t = e.touches[0];
      const ndx = t.clientX - rect.left - x0;
      const ndy = t.clientY - rect.top - y0;
      if (!horizontal) {
        // Decide the gesture axis once movement exceeds ~10px.
        if (Math.abs(ndx) < 10 && Math.abs(ndy) < 10) return;
        horizontal = ndx > 0 && Math.abs(ndx) > Math.abs(ndy) * 1.2;
        if (!horizontal) {
          fromEdge = false;
          return;
        }
        // Reveal the previous screen underneath for this gesture.
        const st = useRdp.getState();
        const top = st.stack.length ? st.stack[st.stack.length - 1] : null;
        setPreviewScreen(top?.screen ?? null);
      }
      // Horizontal edge-drag — stop the page from scrolling instead.
      e.preventDefault();
      dx = Math.max(0, Math.min(ndx, 180));
      setSwipeX(dx);
    };

    frame.addEventListener("touchstart", onStart, { passive: true });
    frame.addEventListener("touchmove", onMove, { passive: false });
    frame.addEventListener("touchend", onEnd, { passive: true });
    frame.addEventListener("touchcancel", onEnd, { passive: true });
    return () => {
      frame.removeEventListener("touchstart", onStart);
      frame.removeEventListener("touchmove", onMove);
      frame.removeEventListener("touchend", onEnd);
      frame.removeEventListener("touchcancel", onEnd);
    };
  }, []);

  // Bottom nav is also revealed underneath while a swipe is in progress
  // toward the tab root, so the layer peels away onto the tab UI.
  const showNav = !splash && (!screen || swipeX > 0);

  return (
    <div className="rdp-page fixed inset-0 flex justify-center overflow-hidden">
      <div ref={frameRef} className="rdp-page relative h-full w-full max-w-[430px]">
        {/* Tab content — pull down anywhere to refresh (P mark appears
            below the notch, above the tab content, like the original) */}
        {!splash && (
          <PullToRefresh className="h-full" safeTop onRefresh={refresh}>
            <main>
              {tab === "home" && <HomeScreen />}
              {tab === "cards" && <CardsScreen />}
              {tab === "recipients" && <RecipientsScreen />}
              {tab === "assets" && <AssetsScreen />}
              {tab === "trade" && <TradeScreen />}
            </main>
          </PullToRefresh>
        )}

        {/* Floating bottom nav (hidden on stacked screens, revealed
            underneath during an iOS-style swipe-back) */}
        {showNav && <BottomNav />}

        {/* Previous screen revealed underneath the dragged layer —
            captured at gesture start, non-interactive */}
        {screen && previewScreen && (
          <div className="rdp-page rdp-back-preview pointer-events-none absolute inset-0 z-40 overflow-hidden">
            <ScreenById id={previewScreen} />
          </div>
        )}

        {/* Stacked screen layer — follows the finger during swipe-back */}
        {screen && (
          <div
            className={cn(
              "rdp-page absolute inset-0 z-50 overflow-y-auto",
              noAnim && "rdp-back-preview"
            )}
            style={
              swipeX > 0
                ? {
                    transform: `translateX(${swipeX}px)`,
                    transition: swipeAnim
                      ? "transform 220ms cubic-bezier(0.32, 0.72, 0, 1)"
                      : "none",
                    boxShadow: "-10px 0 28px rgba(0,0,0,0.20)",
                  }
                : undefined
            }
          >
            <ScreenById id={screen} />
          </div>
        )}

        {/* Splash */}
        {splash && <Splash />}

        {/* Passcode lock — shown after the splash until unlocked */}
        {!splash && !unlocked && <PasscodeScreen />}

        {/* Toast */}
        {toast && (
          <button
            onClick={clearToast}
            className={cn(
              "fixed bottom-28 left-1/2 z-[80] max-w-[85%] -translate-x-1/2 rounded-full px-5 py-3 text-center text-[13.5px] font-medium shadow-xl",
              toast.tone === "success"
                ? "bg-[#34C759] text-white"
                : toast.tone === "error"
                  ? "bg-[#EB0028] text-white"
                  : "bg-[var(--rdp-surface-2)] text-[var(--rdp-text)]"
            )}
          >
            {toast.msg}
          </button>
        )}
      </div>
    </div>
  );
}

/** Maps a stacked screen id to its component — used both by the live
 *  layer and by the swipe-back preview underneath it. */
function ScreenById({ id }: { id: ScreenId }) {
  switch (id) {
    case "transactions":
      return <TransactionsScreen />;
    case "tx-detail":
      return <TxDetailScreen />;
    case "deposit-detail":
      return <DepositDetailScreen />;
    case "crypto-detail":
      return <CryptoDetailScreen />;
    case "notifications":
      return <NotificationsScreen />;
    case "under-review":
      return <UnderReviewScreen />;
    case "send":
      return <SendScreen />;
    case "receive":
      return <ReceiveScreen />;
    case "scan":
      return <ScanScreen />;
    case "more":
      return <MoreScreen />;
    case "deposit":
      return <DepositScreen />;
    case "profile":
      return <ProfileScreen />;
    case "invite":
      return <InviteScreen />;
    case "asset-detail":
      return <AssetDetailScreen />;
    case "bank-transfer":
      return <BankTransferScreen />;
    case "tickets":
      return <TicketsScreen />;
    case "ticket-detail":
      return <TicketDetailScreen />;
    case "ticket-status":
      return <TicketStatusScreen />;
    default:
      return null;
  }
}

/** Splash — RedotPay logo centered: red on white (day) / white on
 * black (night), following the system theme like the original. */
function Splash() {
  return (
    <div className="rdp-page absolute inset-0 z-[90] flex items-center justify-center">
      <img
        src="/brand/redotpay-logo.png"
        alt="RedotPay"
        className="h-[52px] w-auto select-none dark:hidden"
        draggable={false}
      />
      <img
        src="/brand/redotpay-logo-white.png"
        alt="RedotPay"
        className="hidden h-[52px] w-auto select-none dark:block"
        draggable={false}
      />
    </div>
  );
}

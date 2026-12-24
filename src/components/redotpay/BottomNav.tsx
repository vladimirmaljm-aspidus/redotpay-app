"use client";

import { useRdp } from "@/lib/redotpay/store";
import { cn } from "@/lib/utils";
import type { TabId } from "@/lib/redotpay/types";
import {
  IconHomeFilled,
  IconCardFilled,
  IconRecipientsFilled,
  IconAssetsFilled,
  IconTradeFilled,
} from "./ui/NavIcons";

/* ============================================================
   Bottom navigation — geometry measured 1:1 from the live app:
   a compact ~46px floating capsule (fully-rounded ends) with
   Home | Card | Recipients | Assets, plus a DETACHED circular
   Trade button of the same height on the right. The active tab
   is a full-height pill (inset ~2px) with the brand-red glyph.

   When the Trade tab is open, the real app swaps the bar to
   Pay | Home | Perps | Predictions — mirrored here.
   ============================================================ */

const MAIN_TABS: {
  id: TabId;
  label: string;
  icon: (p: { className?: string }) => React.ReactNode;
}[] = [
  { id: "home", label: "Home", icon: IconHomeFilled },
  { id: "cards", label: "Card", icon: IconCardFilled },
  { id: "recipients", label: "Recipients", icon: IconRecipientsFilled },
  { id: "assets", label: "Assets", icon: IconAssetsFilled },
];

export function BottomNav() {
  const tab = useRdp((s) => s.tab);
  const setTab = useRdp((s) => s.setTab);
  const showToast = useRdp((s) => s.showToast);

  /* On the Trade tab the bar becomes Pay | Home | Perps | Predictions */
  if (tab === "trade") {
    return (
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 px-3 pb-[10px]">
        <nav
          className="rdp-navbar pointer-events-auto flex h-[46px] flex-1 items-stretch p-[2px]"
          role="tablist"
          aria-label="Main navigation"
        >
          <TradeModeTab
            label="Pay"
            active={false}
            onClick={() => setTab("home")}
            icon={
              <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
                <circle cx="12" cy="12" r="9.2" fill="currentColor" />
                <text
                  x="12"
                  y="16.2"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fontFamily="system-ui, sans-serif"
                  fill="var(--rdp-nav-bg, #fff)"
                >
                  $
                </text>
              </svg>
            }
          />
          <TradeModeTab
            label="Home"
            active
            onClick={() => setTab("home")}
            icon={<IconHomeFilled className="h-[19px] w-[19px]" />}
          />
          <TradeModeTab
            label="Perps"
            active={false}
            onClick={() => showToast("Perps")}
            icon={
              <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 17.5l5-6 4 3.4 5.5-7" />
                <path d="M15 7.6h3.9v3.9" />
              </svg>
            }
          />
          <TradeModeTab
            label="Predictions"
            active={false}
            onClick={() => showToast("Predictions")}
            icon={
              <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true">
                <circle cx="12" cy="12" r="9.2" fill="currentColor" />
                <path
                  d="M15.9 8.2 9 13.1m0 0v-3m0 3h3M8.1 15.8 15 10.9m0 0v3m0-3h-3"
                  stroke="var(--rdp-nav-bg, #fff)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
        </nav>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 px-3 pb-[10px]">
      {/* Main pill: 4 tabs */}
      <nav
        className="rdp-navbar pointer-events-auto flex h-[46px] flex-1 items-stretch p-[2px]"
        role="tablist"
        aria-label="Main navigation"
      >
        {MAIN_TABS.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              aria-label={label}
              onClick={() => setTab(id)}
              className={cn(
                "flex flex-1 flex-col items-center justify-center gap-[2px] rounded-full px-1 transition-colors",
                active && "rdp-nav-active"
              )}
            >
              <Icon
                className={cn(
                  "h-[19px] w-[19px]",
                  active ? "text-[var(--rdp-scan-red)]" : "text-[var(--rdp-text)]"
                )}
              />
              <span
                className={cn(
                  "text-[10px] leading-none",
                  active
                    ? "font-semibold text-[var(--rdp-scan-red)]"
                    : "font-medium text-[var(--rdp-text-2)]"
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Detached Trade circle — same height as the bar */}
      <button
        role="tab"
        aria-label="Trade"
        aria-selected={tab === "trade"}
        onClick={() => setTab("trade")}
        className="rdp-navbar pointer-events-auto flex h-[46px] w-[64px] shrink-0 flex-col items-center justify-center gap-[2px] rounded-full"
      >
        <IconTradeFilled className="h-[19px] w-[19px] text-[var(--rdp-text)]" />
        <span className="text-[10px] font-medium leading-none text-[var(--rdp-text-2)]">
          Trade
        </span>
      </button>
    </div>
  );
}

/* A tab inside the trade-mode bar */
function TradeModeTab({
  label,
  active,
  onClick,
  icon,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <button
      role="tab"
      aria-selected={active}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-[2px] rounded-full px-1 transition-colors",
        active && "rdp-nav-active"
      )}
    >
      <span className={cn(active ? "text-[var(--rdp-scan-red)]" : "text-[var(--rdp-text)]")}>
        {icon}
      </span>
      <span
        className={cn(
          "text-[10px] leading-none",
          active
            ? "font-semibold text-[var(--rdp-scan-red)]"
            : "font-medium text-[var(--rdp-text-2)]"
        )}
      >
        {label}
      </span>
    </button>
  );
}

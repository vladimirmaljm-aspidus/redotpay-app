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

const TABS: {
  id: TabId;
  label: string;
  icon: (p: { className?: string }) => React.ReactNode;
}[] = [
  { id: "home", label: "Home", icon: IconHomeFilled },
  { id: "cards", label: "Card", icon: IconCardFilled },
  { id: "recipients", label: "Recipients", icon: IconRecipientsFilled },
  { id: "assets", label: "Assets", icon: IconAssetsFilled },
];

/**
 * Bottom navigation — matches the real app 1:1: a wide frosted pill
 * with Home | Card | Recipients | Assets, plus a DETACHED circular
 * Trade button on the right (icon + label inside the circle).
 * Active tab sits on a neutral gray pill with a brand-red glyph.
 * The bar docks nearly flush with the screen bottom (8px) — like
 * the original, it overlaps the iOS home-indicator zone instead of
 * floating above the safe-area inset.
 */
export function BottomNav() {
  const tab = useRdp((s) => s.tab);
  const setTab = useRdp((s) => s.setTab);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 px-3 pb-[8px]">
      {/* Main pill: 4 tabs */}
      <nav
        className="rdp-navbar pointer-events-auto flex max-w-[78%] flex-1 items-stretch px-1.5 py-1.5"
        role="tablist"
        aria-label="Main navigation"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              aria-label={label}
              onClick={() => setTab(id)}
              className={cn(
                "flex flex-1 flex-col items-center justify-center gap-[3px] rounded-[22px] px-1 py-[7px] transition-colors",
                active && "rdp-nav-active"
              )}
            >
              <Icon
                className={cn(
                  "h-[23px] w-[23px]",
                  active ? "text-[#EB0028]" : "text-[var(--rdp-text)]"
                )}
              />
              <span
                className={cn(
                  "text-[10.5px] leading-none",
                  active
                    ? "font-semibold text-[#EB0028]"
                    : "font-medium text-[var(--rdp-text-2)]"
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Detached Trade circle */}
      <button
        role="tab"
        aria-label="Trade"
        aria-selected={tab === "trade"}
        onClick={() => setTab("trade")}
        className={cn(
          "rdp-navbar pointer-events-auto flex h-[68px] w-[68px] shrink-0 flex-col items-center justify-center gap-[3px] rounded-full",
          tab === "trade" && "rdp-nav-active"
        )}
      >
        <IconTradeFilled
          className={cn(
            "h-[23px] w-[23px]",
            tab === "trade" ? "text-[#EB0028]" : "text-[var(--rdp-text)]"
          )}
        />
        <span
          className={cn(
            "text-[10.5px] leading-none",
            tab === "trade"
              ? "font-semibold text-[#EB0028]"
              : "font-medium text-[var(--rdp-text-2)]"
          )}
        >
          Trade
        </span>
      </button>
    </div>
  );
}

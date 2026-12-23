"use client";

import { useRdp } from "@/lib/redotpay/store";
import { cn } from "@/lib/utils";
import type { TabId } from "@/lib/redotpay/types";
import {
  IconHomeFilled,
  IconCardFilled,
  IconRecipientsFilled,
  IconAssetsFilled,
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
 * Bottom navigation — wide floating rounded bar like the official
 * app: Home | Card | Recipients | Assets. Filled glyphs, active tab
 * highlighted with a soft pill + brand red.
 */
export function BottomNav() {
  const tab = useRdp((s) => s.tab);
  const setTab = useRdp((s) => s.setTab);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <nav
        className="rdp-navbar pointer-events-auto flex w-full max-w-[406px] items-stretch px-1.5 py-1.5"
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
    </div>
  );
}

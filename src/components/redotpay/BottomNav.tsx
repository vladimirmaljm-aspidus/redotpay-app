"use client";

import { House, CreditCard, Users, CircleDollarSign, ChartLine } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { cn } from "@/lib/utils";
import type { TabId } from "@/lib/redotpay/types";

const TABS: { id: TabId; label: string; icon: typeof House }[] = [
  { id: "home", label: "Home", icon: House },
  { id: "cards", label: "Card", icon: CreditCard },
  { id: "recipients", label: "Recipients", icon: Users },
  { id: "assets", label: "Assets", icon: CircleDollarSign },
];

/**
 * Floating pill nav — Home | Card | Recipients | Assets + detached
 * circular Trade button. Active tab shows the icon inside a soft red
 * circle, matching the official app.
 */
export function BottomNav() {
  const tab = useRdp((s) => s.tab);
  const setTab = useRdp((s) => s.setTab);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto flex items-center gap-1">
        {/* Main pill */}
        <nav
          className="rdp-navpill flex items-center px-2 py-2"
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
                className="flex h-[58px] w-[66px] flex-col items-center justify-center gap-0.5 rounded-full transition-colors"
              >
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                    active && "rdp-nav-active"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-[20px] w-[20px] transition-colors",
                      active ? "text-[#EB0028]" : "text-[#8E8E93]"
                    )}
                    strokeWidth={active ? 2.2 : 1.8}
                  />
                </span>
                <span
                  className={cn(
                    "text-[10px] leading-none",
                    active
                      ? "font-semibold text-[#EB0028]"
                      : "font-medium text-[#8E8E93]"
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
            "rdp-navpill pointer-events-auto ml-2.5 flex h-[58px] w-[58px] items-center justify-center transition-colors",
            tab === "trade" ? "text-[#EB0028]" : "text-[#8E8E93]"
          )}
        >
          <ChartLine
            className={cn(
              "h-[23px] w-[23px]",
              tab === "trade" ? "rdp-nav-active rounded-full p-[3px]" : ""
            )}
            strokeWidth={tab === "trade" ? 2.2 : 1.8}
          />
        </button>
      </div>
    </div>
  );
}

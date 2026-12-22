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
 * circular Trade button. Matches the real RedotPay layout.
 */
export function BottomNav() {
  const tab = useRdp((s) => s.tab);
  const setTab = useRdp((s) => s.setTab);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-5">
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
                className={cn(
                  "flex h-12 w-[68px] flex-col items-center justify-center gap-0.5 rounded-full transition-colors",
                  active ? "text-[#EB0028]" : "text-[#8E8E93]"
                )}
              >
                <Icon
                  className="h-[22px] w-[22px]"
                  strokeWidth={active ? 2.2 : 1.8}
                />
                <span
                  className={cn(
                    "text-[10px] leading-none",
                    active ? "font-semibold" : "font-medium"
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
            "pointer-events-auto rdp-navpill ml-2.5 flex h-[56px] w-[56px] items-center justify-center transition-colors",
            tab === "trade" ? "text-[#EB0028]" : "text-[#8E8E93]"
          )}
        >
          <ChartLine
            className="h-[24px] w-[24px]"
            strokeWidth={tab === "trade" ? 2.2 : 1.8}
          />
        </button>
      </div>
    </div>
  );
}

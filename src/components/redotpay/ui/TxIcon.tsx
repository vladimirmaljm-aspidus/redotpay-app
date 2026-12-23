"use client";

import { CarTaxiFront, Store, Plus, Building2 } from "lucide-react";
import type { TxIcon as TxIconType } from "@/lib/redotpay/types";

/** Dark circular merchant icon used on transaction rows. */
export function TxIcon({ icon, size = 44 }: { icon: TxIconType; size?: number }) {
  const icons: Record<TxIconType, React.ReactNode> = {
    // Ride-hailing car with radiating burst lines (real app glyph, filled)
    car: (
      <svg viewBox="0 0 24 24" className="h-[21px] w-[21px]" aria-hidden="true">
        {/* cabin */}
        <rect x="6.2" y="5.6" width="9" height="5.4" rx="2.4" fill="currentColor" />
        {/* body */}
        <rect x="2.6" y="9.4" width="18.6" height="6" rx="2.4" fill="currentColor" />
        {/* wheels */}
        <circle cx="7.2" cy="16.6" r="1.9" fill="currentColor" />
        <circle cx="16.6" cy="16.6" r="1.9" fill="currentColor" />
        {/* burst lines */}
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M17.4 4.6l1.3-1.7" />
          <path d="M19.6 7.4l2-.5" />
          <path d="M15.6 3.4l.4-2" />
        </g>
      </svg>
    ),
    taxi: <CarTaxiFront className="h-[21px] w-[21px]" strokeWidth={1.7} />,
    store: <Store className="h-[21px] w-[21px]" strokeWidth={1.7} />,
    plus: <Plus className="h-[22px] w-[22px]" strokeWidth={2} />,
    building: <Building2 className="h-[21px] w-[21px]" strokeWidth={1.7} />,
  };
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-[var(--rdp-surface)] text-[var(--rdp-text)]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {icons[icon]}
    </span>
  );
}

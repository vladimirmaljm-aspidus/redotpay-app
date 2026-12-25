"use client";

import { Store, Plus, Building2 } from "lucide-react";
import type { TxIcon as TxIconType } from "@/lib/redotpay/types";

/** Dark circular merchant icon used on transaction rows — #1A1A1A
 *  circle (pixel-sampled) with white outline glyphs. */
export function TxIcon({ icon, size = 42 }: { icon: TxIconType; size?: number }) {
  const icons: Record<TxIconType, React.ReactNode> = {
    // Car front + radiating beams — outline style like the real app
    car: (
      <svg
        viewBox="0 0 24 24"
        className="h-[22px] w-[22px]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {/* windshield / cabin */}
        <path d="M8.6 5.5h4.4a1.6 1.6 0 0 1 1.55 1.2l.85 3.3H6.2l.85-3.3A1.6 1.6 0 0 1 8.6 5.5Z" />
        {/* body */}
        <rect x="4.4" y="10" width="13" height="5.2" rx="1.6" />
        {/* wheels */}
        <path d="M7.4 15.2v1.6M14.4 15.2v1.6" />
        {/* radiating beams (top-right burst) */}
        <path d="M19.4 6.2l1.5-1.4M20.2 9.3l1.9-.4M17.6 4.4l.4-1.9" />
      </svg>
    ),
    taxi: (
      <svg
        viewBox="0 0 24 24"
        className="h-[22px] w-[22px]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 5.5h4.2a1.6 1.6 0 0 1 1.55 1.2l.85 3.3H6.6l.85-3.3A1.6 1.6 0 0 1 9 5.5Z" />
        <rect x="4.8" y="10" width="12.6" height="5.2" rx="1.6" />
        <path d="M7.8 15.2v1.6M14.4 15.2v1.6" />
        <path d="M19.6 6.2l1.5-1.4M20.4 9.3l1.9-.4M17.8 4.4l.4-1.9" />
      </svg>
    ),
    store: <Store className="h-[21px] w-[21px]" strokeWidth={1.7} />,
    plus: <Plus className="h-[21px] w-[21px]" strokeWidth={1.8} />,
    building: <Building2 className="h-[21px] w-[21px]" strokeWidth={1.7} />,
    /* Crypto transfers (IMG_7080-82): minus bar for Withdrawal,
       right arrow for Receive — same stroke style as the real app. */
    withdraw: (
      <svg
        viewBox="0 0 24 24"
        className="h-[21px] w-[21px]"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M5 12h14" />
      </svg>
    ),
    receive: (
      <svg
        viewBox="0 0 24 24"
        className="h-[21px] w-[21px]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    ),
  };
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-[var(--rdp-tx-circle)] text-[var(--rdp-text)]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {icons[icon]}
    </span>
  );
}

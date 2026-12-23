"use client";

import { Car, CarTaxiFront, Store, Plus, Building2 } from "lucide-react";
import type { TxIcon as TxIconType } from "@/lib/redotpay/types";

/** Dark circular merchant icon used on transaction rows. */
export function TxIcon({ icon, size = 44 }: { icon: TxIconType; size?: number }) {
  const icons: Record<TxIconType, React.ReactNode> = {
    car: <Car className="h-[21px] w-[21px]" strokeWidth={1.7} />,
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

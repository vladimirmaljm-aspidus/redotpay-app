"use client";

import { ChevronRight } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount, fmtUsdt, fmtFullTime } from "@/lib/redotpay/format";
import { statusColor, UsdtBadge } from "../brand";
import { TxIcon } from "../ui/TxIcon";
import { ScreenHeader, HelpShareActions } from "../ScreenHeader";
import { cn } from "@/lib/utils";

export function TxDetailScreen() {
  const tx = useRdp((s) => s.activeTx);
  const showToast = useRdp((s) => s.showToast);

  if (!tx || tx.kind !== "card") return null;

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="" actions={<HelpShareActions />} />

      <div className="flex-1 px-4 pb-32">
        {/* ---------- Hero ---------- */}
        <section className="flex flex-col items-center gap-2.5 pb-6 pt-4">
          <span className="flex h-[64px] w-[64px] items-center justify-center rounded-2xl bg-[var(--rdp-surface)]">
            <TxIconInner icon={tx.icon} />
          </span>
          <h1 className="text-[18px] font-semibold text-[var(--rdp-text)]">{tx.merchant}</h1>
          <p className="text-[32px] font-bold tracking-tight text-[var(--rdp-text)]">
            {fmtAmount(tx.amount)} {tx.currency}
          </p>
          <p
            className={cn(
              "flex items-center gap-1 text-[14px] font-medium",
              statusColor(tx.status)
            )}
          >
            <span className="border-b border-dotted border-current">
              {tx.status}
            </span>
          </p>
          {tx.category && (
            <span className="rdp-chip flex items-center gap-1.5 px-3 py-1">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#EB0028]" />
              <span className="text-[12.5px] font-medium text-[var(--rdp-text)]">
                {tx.category}
              </span>
            </span>
          )}
        </section>

        {/* ---------- Promo carousel ---------- */}
        <section className="mb-5">
          <div className="rdp-scroll-x hide-scrollbar -mx-4 gap-3 px-4">
            <button
              onClick={() => showToast("RedotPay Pro")}
              className="flex h-[76px] w-[86%] shrink-0 items-center gap-3 rounded-2xl bg-[var(--rdp-surface)] px-4 active:opacity-80"
            >
              <span className="flex-1 text-left text-[14px] font-semibold leading-snug text-[var(--rdp-text)]">
                RedotPay Pro for 3% cashback!
              </span>
              <span className="flex items-center gap-1.5">
                <span className="flex items-center gap-0.5 rounded-md bg-[var(--rdp-text)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--rdp-btn-primary-fg)]">
                   Pay
                </span>
                <span className="rounded-md bg-[var(--rdp-text)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--rdp-btn-primary-fg)]">
                  G Pay
                </span>
              </span>
              <ChevronRight className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
            </button>
            <div className="flex h-[76px] w-[86%] shrink-0 items-center justify-center rounded-2xl bg-[var(--rdp-surface)]">
              <p className="px-6 text-center text-[13.5px] font-semibold text-[var(--rdp-text-2)]">
                Send crypto, zero fees
              </p>
            </div>
          </div>
          <div className="mt-2.5 flex justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--rdp-text)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--rdp-text-3)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--rdp-text-3)]" />
          </div>
        </section>

        {/* ---------- Summary ---------- */}
        <section className="mb-4">
          <SummaryRow label="Payment method" value={tx.paymentMethod ?? "Balance"} />
          {tx.usdtAmount !== undefined && (
            <SummaryRow label="Currency" value="" badge={<UsdtBadge size={24} />} />
          )}
          {tx.usdtAmount !== undefined && (
            <SummaryRow
              label="Amount"
              value={`${fmtUsdt(tx.usdtAmount)} USDT`}
              bold
            />
          )}
          <button
            onClick={() => showToast("View details")}
            className="flex w-full items-center py-3 text-[13.5px] font-semibold text-[var(--rdp-text-2)] underline underline-offset-4 active:opacity-70"
          >
            Details
          </button>
        </section>

        {/* ---------- Transaction details ---------- */}
        <section>
          <h2 className="pb-1 pt-2 text-[17px] font-semibold text-[var(--rdp-text)]">
            Transaction details
          </h2>
          <div>
            <DetailRow label="Date" value={fmtFullTime(tx.timestamp)} />
            <DetailRow
              label="Card number"
              value={`•••• ${tx.cardLast4 ?? ""}`}
            />
            {tx.mcc && <DetailRow label="Merchant Category Code (MCC)" value={tx.mcc} />}
            {tx.txType && <DetailRow label="Type" value={tx.txType} />}
          </div>
        </section>
      </div>
    </div>
  );
}

function TxIconInner({ icon }: { icon: string }) {
  // Larger variant for the hero
  return <TxIcon icon={icon as never} size={34} />;
}

function SummaryRow({
  label,
  value,
  badge,
  bold,
}: {
  label: string;
  value: string;
  badge?: React.ReactNode;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--rdp-divider-solid)] py-3.5 last:border-b-0">
      <span className="text-[14px] text-[var(--rdp-text-2)]">{label}</span>
      <span
        className={cn(
          "flex items-center gap-2 text-[14px] text-[var(--rdp-text)]",
          bold && "font-semibold"
        )}
      >
        {badge}
        {value}
      </span>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-[var(--rdp-divider-solid)] py-3.5 last:border-b-0">
      <span className="shrink-0 text-[14px] text-[var(--rdp-text-2)]">{label}</span>
      <span className="break-all text-right text-[14px] font-medium text-[var(--rdp-text)]">
        {value}
      </span>
    </div>
  );
}

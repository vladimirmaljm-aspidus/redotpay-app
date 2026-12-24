"use client";

import { useState } from "react";
import { ChevronRight, Copy, X } from "lucide-react";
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
          {/* merchant — gray, regular (like the real app) */}
          <h1 className="text-[17px] font-medium text-[var(--rdp-text-2)]">{tx.merchant}</h1>
          <p className="text-[32px] font-bold tracking-tight text-[var(--rdp-text)]">
            {fmtAmount(tx.amount)} {tx.currency}
          </p>
          <p
            className={cn(
              "flex items-center gap-1 text-[14px]",
              statusColor(tx.status)
            )}
          >
            <span className="border-b border-dotted border-current">
              {tx.status}
            </span>
          </p>
          {tx.category && (
            <span className="mt-1 flex items-center gap-2 rounded-full border border-[var(--rdp-border)] bg-[var(--rdp-bg)] px-3.5 py-1.5">
              {/* pink circle + dark glyph, like the Consumption pill */}
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#F3DEE9]">
                <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 11h16M5.5 11l.9-5.1A2 2 0 0 1 8.4 4.2h7.2a2 2 0 0 1 2 1.7l.9 5.1M6 11l-.8 7.2A2 2 0 0 0 7.2 20.5h9.6a2 2 0 0 0 2-2.3L18 11" />
                  <path d="M9.5 15.5h5" />
                </svg>
              </span>
              <span className="text-[13px] font-medium text-[var(--rdp-text)]">
                {tx.category}
              </span>
            </span>
          )}
        </section>

        {/* ---------- Promo banner (white → soft pink, paper plane) ---------- */}
        <section className="mb-5">
          <div className="rdp-scroll-x hide-scrollbar -mx-4 gap-3 px-4">
            <button
              onClick={() => showToast("First transfer with 0 fees")}
              className="flex h-[76px] w-[86%] shrink-0 items-center gap-3 rounded-2xl border border-[var(--rdp-border)] bg-gradient-to-r from-[var(--rdp-bg)] to-[#FBE9EC] px-4 active:opacity-80"
            >
              {/* red 3D paper plane */}
              <svg viewBox="0 0 48 48" className="h-[34px] w-[34px] shrink-0" aria-hidden="true">
                <path d="M4 24 44 6 30 42l-8.5-12.5L4 24Z" fill="#EB0028" />
                <path d="M21.5 29.5 44 6 30 42l-8.5-12.5Z" fill="#C60020" />
              </svg>
              <span className="flex-1 text-left text-[13.5px] font-medium leading-snug text-[var(--rdp-text)]">
                Send any currency worldwide. No transfer fee on your first
                transfer.
              </span>
              <ChevronRight className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
            </button>
          </div>
          <div className="mt-2.5 flex justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--rdp-text)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--rdp-text-3)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--rdp-text-3)]" />
          </div>
        </section>

        {/* ---------- Summary (no dividers, values semibold) ---------- */}
        <section className="mb-4">
          <SummaryRow label="Payment method" value={tx.paymentMethod ?? "Balance"} />
          {tx.usdtAmount !== undefined && (
            <SummaryRow label="Currency" value="" badge={<UsdtBadge size={24} />} />
          )}
          {tx.usdtAmount !== undefined && (
            <SummaryRow
              label="Amount"
              value={`- ${fmtUsdt(tx.usdtAmount).replace("-", "")} USDT`}
              bold
            />
          )}
          <button
            onClick={() => showToast("View details")}
            className="flex w-full items-center py-3 text-[13.5px] font-semibold text-[var(--rdp-text)] underline underline-offset-4 active:opacity-70"
          >
            Details
          </button>
        </section>

        {/* ---------- Transaction details ---------- */}
        <section>
          <h2 className="pb-1 pt-2 text-[17px] font-bold text-[var(--rdp-text)]">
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
            <DetailRow label="Channel" value="POS" />
            <DetailRow label="Merchant city" value="Dubai" />
            <DetailRow label="Merchant country" value="AE" />
            <DetailRow
              label="Transaction ID"
              value="466356319938767"
              copyable
              onCopy={() => copy("Transaction ID", "466356319938767")}
            />
            <DetailRow
              label="Authorization code"
              value="2HM6HV"
              copyable
              onCopy={() => copy("Authorization code", "2HM6HV")}
            />
            <DetailRow label="Note" value="Add" link />
          </div>
        </section>

        {/* ---------- Trustpilot review card ---------- */}
        <TrustpilotCard />
      </div>
    </div>
  );

  function copy(label: string, value: string) {
    try {
      navigator.clipboard.writeText(value);
      showToast(`${label} copied`);
    } catch {
      showToast(`Copy not available`);
    }
  }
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
    <div className="flex items-center justify-between py-3.5">
      <span className="text-[14px] text-[var(--rdp-text-2)]">{label}</span>
      <span
        className={cn(
          "flex items-center gap-2 text-[14px] text-[var(--rdp-text)]",
          bold ? "font-bold" : "font-semibold"
        )}
      >
        {badge}
        {value}
      </span>
    </div>
  );
}

function DetailRow({
  label,
  value,
  copyable,
  onCopy,
  link,
}: {
  label: string;
  value: string;
  copyable?: boolean;
  onCopy?: () => void;
  link?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-6 py-3.5">
      <span className="shrink-0 text-[14px] text-[var(--rdp-text-2)]">{label}</span>
      <span className="flex items-center gap-1.5 break-all text-right text-[14px] font-semibold text-[var(--rdp-text)]">
        {link ? (
          <button
            onClick={onCopy}
            className="flex items-center gap-1 font-semibold text-[var(--rdp-text)] active:opacity-70"
          >
            {value}
            <ChevronRight className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
          </button>
        ) : (
          value
        )}
        {copyable && (
          <button
            onClick={onCopy}
            aria-label={`Copy ${label}`}
            className="shrink-0 active:opacity-60"
          >
            <Copy className="h-3.5 w-3.5 text-[var(--rdp-text-2)]" strokeWidth={2} />
          </button>
        )}
      </span>
    </div>
  );
}

/* "Review us on Trustpilot" — the rating prompt card the real app
   shows at the bottom of transaction details. */
function TrustpilotCard() {
  const showToast = useRdp((s) => s.showToast);
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <section className="relative mt-6 rounded-3xl border border-[var(--rdp-border)] bg-[var(--rdp-bg)] px-4 py-5">
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss review card"
        className="absolute right-3.5 top-3.5 active:opacity-60"
      >
        <X className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
      </button>
      <div className="flex flex-col items-center gap-3">
        <p className="flex items-center gap-1.5 text-[15px] font-semibold text-[var(--rdp-text)]">
          Review us on
          <svg viewBox="0 0 89 24" className="h-[15px] w-auto" aria-label="Trustpilot">
            <path
              d="M4.2 0h7.6l1.2 3.7h6.6l-5.4 3.9 2 6.2-5.3-3.9-5.3 3.9 2-6.2L2.2 3.7h6.6L4.2 0Z"
              transform="translate(0 1)"
              fill="#00B67A"
            />
            <text
              x="16"
              y="17"
              fontSize="14"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
              fill="currentColor"
              className="text-[var(--rdp-text)]"
            >
              Trustpilot
            </text>
          </svg>
        </p>
        <div className="flex gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <button
              key={i}
              onClick={() => showToast("Thanks for your feedback!")}
              aria-label={`Rate ${i + 1} stars`}
              className="flex h-[38px] w-[42px] items-center justify-center rounded-md bg-[var(--rdp-surface)] active:opacity-70"
            >
              {/* Trustpilot-style star cutout */}
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
                <rect width="24" height="24" rx="3" fill="#B0B0B5" />
                <path
                  d="M12 4.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 9.8l5-.7L12 4.5Z"
                  fill="#fff"
                />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

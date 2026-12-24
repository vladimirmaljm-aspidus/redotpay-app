"use client";

import { useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount } from "@/lib/redotpay/format";
import { statusColor } from "../brand";
import { ScreenHeader, HeaderAction } from "../ScreenHeader";
import { CircleHelp } from "lucide-react";
import { cn } from "@/lib/utils";

export function DepositDetailScreen() {
  const tx = useRdp((s) => s.activeTx);
  const showToast = useRdp((s) => s.showToast);
  const [tab, setTab] = useState<"status" | "details">("status");

  if (!tx || tx.kind !== "deposit") return null;

  /* Official display status: Pending deposits show as "Processing",
     declined ones as "Declined" — colored accordingly. */
  const displayStatus = tx.status === "Pending" ? "Processing" : tx.status;

  const copy = (label: string, value: string) => {
    try {
      navigator.clipboard.writeText(value);
      showToast(`${label} copied`);
    } catch {
      showToast(`Copy not available`);
    }
  };

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader
        title=""
        actions={
          <HeaderAction label="Help" onClick={() => showToast("Help center")}>
            <CircleHelp className="h-[18px] w-[18px] text-[var(--rdp-text)]" strokeWidth={1.8} />
          </HeaderAction>
        }
      />

      <div className="flex-1 px-4 pb-32">
        {/* ---------- Hero ---------- */}
        <section className="rdp-hairline-b flex flex-col items-center gap-2 pb-6 pt-4">
          <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[var(--rdp-surface)]">
            <span className="text-[32px] font-light text-[var(--rdp-text)]">+</span>
          </span>
          <h1 className="text-[18px] font-semibold text-[var(--rdp-text)]">Deposit details</h1>
          <p className="text-[32px] font-bold tracking-tight text-[var(--rdp-text)]">
            {fmtAmount(tx.amount)} {tx.currency}
          </p>
          <p className={cn("text-[14px]", statusColor(displayStatus))}>
            {displayStatus}
          </p>
        </section>

        {/* ---------- Segmented toggle ---------- */}
        <div className="flex gap-1 rounded-full bg-[var(--rdp-surface)] p-1 my-4">
          <button
            onClick={() => setTab("status")}
            className={cn(
              "h-10 flex-1 rounded-full text-[14px] font-semibold transition-colors",
              tab === "status" ? "rdp-chip-active" : "text-[var(--rdp-text-2)]"
            )}
          >
            Status
          </button>
          <button
            onClick={() => setTab("details")}
            className={cn(
              "h-10 flex-1 rounded-full text-[14px] font-semibold transition-colors",
              tab === "details" ? "rdp-chip-active" : "text-[var(--rdp-text-2)]"
            )}
          >
            Details
          </button>
        </div>

        {tab === "status" ? (
          /* ---------- Timeline ----------
             Each step carries a state: done (green check), failed
             (red X) or active (orange pulsing dot — review running).
             Steps without an explicit state fall back to the legacy
             rule: the final step of a Declined deposit = failed. */
          <section className="flex flex-col">
            {(tx.timeline ?? []).map((step, i) => {
              const last = i === (tx.timeline?.length ?? 0) - 1;
              const state =
                step.state ??
                (tx.status === "Declined" && last ? "failed" : "done");
              return (
                <div key={step.title} className="flex gap-3.5">
                  <div className="flex flex-col items-center">
                    {state === "active" ? (
                      <span className="rdp-step-active flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full">
                        <span className="rdp-step-dot" />
                      </span>
                    ) : (
                      <span
                        className={cn(
                          "flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full",
                          state === "failed"
                            ? "bg-[var(--rdp-red)]"
                            : "bg-[var(--rdp-green)]"
                        )}
                      >
                        {state === "failed" ? (
                          <X className="h-[14px] w-[14px] text-white" strokeWidth={3} />
                        ) : (
                          <Check className="h-[14px] w-[14px] text-white" strokeWidth={3} />
                        )}
                      </span>
                    )}
                    {!last && (
                      <span className="w-[2px] flex-1 bg-[var(--rdp-surface)]" />
                    )}
                  </div>
                  <div className={cn("flex-1", !last && "pb-6")}>
                    <p
                      className={cn(
                        "text-[15px] font-medium",
                        state === "failed"
                          ? "text-[var(--rdp-red)]"
                          : state === "active"
                            ? "text-[var(--rdp-orange)]"
                            : "text-[var(--rdp-text)]"
                      )}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">{step.time}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--rdp-text-2)]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>
        ) : (
          /* ---------- Details ---------- */
          <section className="flex flex-col gap-4">
            <div>
              <h2 className="pb-1 text-[17px] font-semibold text-[var(--rdp-text)]">
                Funding summary
              </h2>
              <div>
                <KVRow
                  label="Deposit amount"
                  value={`${tx.amount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })} ${tx.currency}`}
                />
                <KVRow
                  label="Platform fee"
                  value={`${(tx.platformFee ?? 0).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })} ${tx.currency}`}
                />
              </div>
            </div>

            <div>
              <h2 className="pb-1 text-[17px] font-semibold text-[var(--rdp-text)]">
                Transaction details
              </h2>
              <div>
                <KVRow label="Type" value={tx.depositType ?? "—"} />
                <KVRow label="Method" value={tx.method ?? "—"} />
                {tx.orderId && (
                  <KVRow
                    label="Order ID"
                    value={tx.orderId}
                    copyable
                    onCopy={() => copy("Order ID", tx.orderId!)}
                  />
                )}
                {tx.channelTxId && (
                  <KVRow
                    label="Channel Tx ID"
                    value={tx.channelTxId}
                    copyable
                    onCopy={() => copy("Channel Tx ID", tx.channelTxId!)}
                  />
                )}
                <KVRow label="Remittance" value={tx.remittance ?? "—"} />
                <KVRow label="Created at" value={tx.createdAt ?? "—"} />
                <KVRow
                  label="Status"
                  value={displayStatus}
                  valueClass={statusColor(displayStatus)}
                />
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function KVRow({
  label,
  value,
  copyable,
  onCopy,
  valueClass,
}: {
  label: string;
  value: string;
  copyable?: boolean;
  onCopy?: () => void;
  valueClass?: string;
}) {
  return (
    <div className="rdp-hairline-b flex items-start justify-between gap-4 py-3.5 last:border-b-0">
      <span className="shrink-0 text-[14px] text-[var(--rdp-text-2)]">{label}</span>
      <span
        className={cn(
          "flex min-w-0 items-center gap-1.5 break-all text-right text-[13.5px] text-[var(--rdp-text)]",
          valueClass
        )}
      >
        {value}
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

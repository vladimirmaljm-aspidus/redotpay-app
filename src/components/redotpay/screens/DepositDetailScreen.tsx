"use client";

import { useState } from "react";
import { Check, Copy, X, Plus, CircleHelp, ArrowLeft } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount } from "@/lib/redotpay/format";
import { statusColor } from "../brand";
import { cn } from "@/lib/utils";

/* ============================================================
   Deposit details — pixel-matched to IMG_7049/7050/7051:
   • '+' hero circle 41px on #19191A
   • gray regular title, 30px bold amount, orange status
   • one JOINED Status/Details segmented control (dark
     container + inset sliding white pill — not two buttons)
   • timeline: 20px teal #00BE98 checks, SOLID #565763
     connector with gaps above/below each circle
   • Details rows: no dividers, spacing only (like original)
   ============================================================ */

export function DepositDetailScreen() {
  const tx = useRdp((s) => s.activeTx);
  const closeScreen = useRdp((s) => s.closeScreen);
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
      {/* ---------- Top bar: back + help (outline circle) ---------- */}
      <header className="safe-top sticky top-0 z-30 rdp-header">
        <div className="flex h-[52px] items-center px-4">
          <button
            onClick={closeScreen}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full active:bg-[var(--rdp-divider)]"
          >
            <ArrowLeft
              className="h-[22px] w-[22px] text-[var(--rdp-text)]"
              strokeWidth={2.5}
            />
          </button>
          <button
            onClick={() => showToast("Help center")}
            aria-label="Help"
            className="ml-auto flex h-[30px] w-[30px] items-center justify-center rounded-full border-[1.5px] border-[var(--rdp-tx-sub)] active:opacity-70"
          >
            <CircleHelp
              className="h-[19px] w-[19px] text-[var(--rdp-text)]"
              strokeWidth={1.6}
            />
          </button>
        </div>
      </header>

      <div className="flex-1 px-4 pb-32">
        {/* ---------- Hero ---------- */}
        <section className="flex flex-col items-center gap-2 border-b border-[var(--rdp-divider-solid)] pb-6 pt-3">
          <span className="flex h-[41px] w-[41px] items-center justify-center rounded-full bg-[var(--rdp-surface-2)]">
            <Plus className="h-[20px] w-[20px] text-[var(--rdp-text)]" strokeWidth={1.6} />
          </span>
          <h1 className="text-[15px] font-normal text-[var(--rdp-text-soft)]">
            Deposit details
          </h1>
          <p className="text-[30px] font-bold tracking-tight text-[var(--rdp-text)]">
            {fmtAmount(tx.amount)} {tx.currency}
          </p>
          <p className={cn("text-[14px] font-normal", statusColor(displayStatus))}>
            {displayStatus}
          </p>
        </section>

        {/* ---------- Status / Details — ONE joined segmented control
             (dark container, inset sliding white pill — 1:1) ---------- */}
        <div className="my-4 rdp-segment" data-active={tab === "status" ? "left" : "right"} role="tablist">
          <span className="rdp-segment-indicator" aria-hidden="true" />
          <button
            role="tab"
            aria-selected={tab === "status"}
            className="rdp-segment-btn"
            data-on={tab === "status"}
            onClick={() => setTab("status")}
          >
            Status
          </button>
          <button
            role="tab"
            aria-selected={tab === "details"}
            className="rdp-segment-btn"
            data-on={tab === "details"}
            onClick={() => setTab("details")}
          >
            Details
          </button>
        </div>

        {tab === "status" ? (
          /* ---------- Timeline (solid connector, gaps at circles).
             Each step may carry a state: done (green check), failed
             (red X) or active (orange pulsing dot — review running).
             Legacy fallback: the final step of a Declined deposit is
             rendered as failed. ---------- */
          <section className="flex flex-col">
            {(tx.timeline ?? []).map((step, i) => {
              const last = i === (tx.timeline?.length ?? 0) - 1;
              const state =
                step.state ??
                (tx.status === "Declined" && last ? "failed" : "done");
              return (
                <div key={step.title} className="flex gap-[14px]">
                  <div className="flex flex-col items-center">
                    {state === "active" ? (
                      <span className="rdp-step-active flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full">
                        <span className="rdp-step-dot" />
                      </span>
                    ) : (
                      <span
                        className={cn(
                          "flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full",
                          state === "failed"
                            ? "bg-[#EB0028]"
                            : "bg-[var(--rdp-green)]"
                        )}
                      >
                        {state === "failed" ? (
                          <X className="h-[11px] w-[11px] text-white" strokeWidth={3.5} />
                        ) : (
                          <Check className="h-[11px] w-[11px] text-white" strokeWidth={3.5} />
                        )}
                      </span>
                    )}
                    {/* SOLID gray connector — starts 10px below the circle,
                        ends 10px above the next one (pixel-measured) */}
                    {!last && (
                      <span
                        aria-hidden
                        className="rdp-timeline-line my-[10px] min-h-[16px] flex-1"
                      />
                    )}
                  </div>
                  <div className={cn("flex-1", !last && "pb-[40px]")}>
                    <p
                      className={cn(
                        "text-[16px] font-semibold",
                        state === "failed"
                          ? "text-[var(--rdp-red)]"
                          : state === "active"
                            ? "text-[var(--rdp-orange)]"
                            : "text-[var(--rdp-text)]"
                      )}
                    >
                      {step.title}
                    </p>
                    <p className="mt-[6px] text-[13px] font-normal text-[var(--rdp-text-soft)]">
                      {step.time}
                    </p>
                    <p className="mt-[7px] text-[13px] leading-[1.45] text-[var(--rdp-text-soft)]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>
        ) : (
          /* Details (no dividers — spacing only) */
          <section className="flex flex-col gap-[26px]">
            <div>
              <h2 className="pb-[10px] text-[17px] font-bold text-[var(--rdp-text)]">
                Funding summary
              </h2>
              <div className="flex flex-col gap-[14px]">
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
              <h2 className="pb-[10px] text-[17px] font-bold text-[var(--rdp-text)]">
                Transaction details
              </h2>
              <div className="flex flex-col gap-[14px]">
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
                {/* Status value renders white in the details list
                    (pixel-verified on IMG_7050) — only the hero is orange */}
                <KVRow label="Status" value={displayStatus} />
              </div>
            </div>

            {/* ---------- Sender / recipient (labels per IMG_7051) ---------- */}
            {tx.payer && (
              <div>
                <h2 className="pb-[10px] text-[17px] font-bold text-[var(--rdp-text)]">
                  Sender
                </h2>
                <div className="flex flex-col gap-[14px]">
                  <KVRow label="Sender name" value={tx.payer.name} />
                  <KVRow
                    label="Bank account"
                    value={tx.payer.account}
                    copyable
                    onCopy={() => copy("Bank account", tx.payer!.account)}
                  />
                  {tx.payer.bank && <KVRow label="Bank name" value={tx.payer.bank} />}
                  {tx.payer.swift && <KVRow label="BIC / SWIFT" value={tx.payer.swift} />}
                </div>
              </div>
            )}
            {tx.receiver && (
              <div>
                <h2 className="pb-[10px] text-[17px] font-bold text-[var(--rdp-text)]">
                  Recipient
                </h2>
                <div className="flex flex-col gap-[14px]">
                  <KVRow label="Account name" value={tx.receiver.name} />
                  <KVRow
                    label="Account number"
                    value={tx.receiver.account}
                    copyable
                    onCopy={() => copy("Account number", tx.receiver!.account)}
                  />
                  {tx.receiver.bic && <KVRow label="BIC" value={tx.receiver.bic} />}
                </div>
              </div>
            )}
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
    <div className="flex items-start justify-between gap-4 py-[3px]">
      <span className="shrink-0 text-[13.5px] font-normal text-[var(--rdp-text-2)]">
        {label}
      </span>
      <span
        className={cn(
          "flex min-w-0 items-center gap-1.5 break-all text-right text-[13.5px] font-normal text-[var(--rdp-text)]",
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
            <Copy className="h-4 w-4 text-[var(--rdp-text)]" strokeWidth={1.8} />
          </button>
        )}
      </span>
    </div>
  );
}

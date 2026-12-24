"use client";

import { useState } from "react";
import { Check, Copy, Plus, X } from "lucide-react";
import { CircleHelp } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount } from "@/lib/redotpay/format";
import { statusColor } from "../brand";
import { ScreenHeader } from "../ScreenHeader";
import { cn } from "@/lib/utils";

/* ============================================================
   Deposit detail — geometry sampled 1:1 from the real app
   (iPhone screenshots IMG_7049/50/51, 3x scale, divided by 3):
   hero circle 57px, amount ~30px, segmented control 37px with a
   white active capsule, timeline circles 20px, 1px connector
   with 11px gaps, Details tab with Sender/Recipient blocks.
   ============================================================ */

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
          <button
            onClick={() => showToast("Help center")}
            aria-label="Help"
            className="rdp-help-btn flex h-8 w-8 items-center justify-center active:opacity-70"
          >
            <CircleHelp
              className="h-[22px] w-[22px] text-[var(--rdp-text)]"
              strokeWidth={1.6}
            />
          </button>
        }
      />

      <div className="flex-1 px-4 pb-32">
        {/* ---------- Hero ---------- */}
        <section className="flex flex-col items-center pt-[2px]">
          <span className="flex h-[57px] w-[57px] items-center justify-center rounded-full bg-[var(--rdp-dep-circle)]">
            <Plus
              className="h-5 w-5 text-[var(--rdp-text)]"
              strokeWidth={2}
            />
          </span>
          <h1 className="mt-[8px] text-[15px] text-[var(--rdp-timeline-text)]">
            Deposit details
          </h1>
          <p className="mt-[10px] text-[30px] font-bold leading-9 tracking-tight text-[var(--rdp-text)]">
            {fmtAmount(tx.amount)} {tx.currency}
          </p>
          <p className={cn("mt-[8px] text-[15px]", statusColor(displayStatus))}>
            {displayStatus}
          </p>
        </section>

        {/* ---------- Hairline + segmented control ---------- */}
        <div className="mt-[26px] h-px bg-[var(--rdp-dep-divider)]" />
        <div className="mt-[26px] flex h-[37px] rounded-full bg-[var(--rdp-seg-track)] p-[2px]">
          <button
            onClick={() => setTab("status")}
            className={cn(
              "flex h-[33px] flex-1 items-center justify-center rounded-full",
              tab === "status" && "rdp-seg-active"
            )}
          >
            <span
              className={cn(
                "text-[14px] font-medium leading-5",
                tab === "status"
                  ? "text-[#0a0a0a]"
                  : "text-[var(--rdp-seg-inactive)]"
              )}
            >
              Status
            </span>
          </button>
          <button
            onClick={() => setTab("details")}
            className={cn(
              "flex h-[33px] flex-1 items-center justify-center rounded-full",
              tab === "details" && "rdp-seg-active"
            )}
          >
            <span
              className={cn(
                "text-[14px] font-medium leading-5",
                tab === "details"
                  ? "text-[#0a0a0a]"
                  : "text-[var(--rdp-seg-inactive)]"
              )}
            >
              Details
            </span>
          </button>
        </div>

        {tab === "status" ? (
          /* ---------- Timeline ----------
             Each step carries a state: done (green check), failed
             (red X) or active (orange pulsing dot — review running).
             Steps without an explicit state fall back to the legacy
             rule: the final step of a Declined deposit = failed. */
          <section className="ml-[3px] mt-[19px] flex flex-col">
            {(tx.timeline ?? []).map((step, i) => {
              const last = i === (tx.timeline?.length ?? 0) - 1;
              const state =
                step.state ??
                (tx.status === "Declined" && last ? "failed" : "done");
              return (
                <div key={step.title} className="flex gap-[12px]">
                  <div className="flex flex-col items-center">
                    {state === "active" ? (
                      <span className="rdp-step-active flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                        <span className="rdp-step-dot" />
                      </span>
                    ) : (
                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          state === "failed"
                            ? "bg-[var(--rdp-red)]"
                            : "bg-[var(--rdp-green)]"
                        )}
                      >
                        {state === "failed" ? (
                          <X
                            className="h-[11px] w-[11px] text-white"
                            strokeWidth={3}
                          />
                        ) : (
                          <Check
                            className="h-[11px] w-[11px] text-white"
                            strokeWidth={3}
                          />
                        )}
                      </span>
                    )}
                    {!last && (
                      <span className="my-[11px] w-px flex-1 bg-[var(--rdp-timeline-line)]" />
                    )}
                  </div>
                  <div className={cn("flex-1", !last && "pb-[26px]")}>
                    <p
                      className={cn(
                        "text-[16px] font-semibold leading-[21px]",
                        state === "failed"
                          ? "text-[var(--rdp-red)]"
                          : state === "active"
                            ? "text-[var(--rdp-orange)]"
                            : "text-[var(--rdp-text)]"
                      )}
                    >
                      {step.title}
                    </p>
                    <p className="mt-[10px] text-[12px] leading-4 text-[var(--rdp-timeline-text)]">
                      {step.time}
                    </p>
                    <p className="mt-[8px] text-[13.5px] leading-[20px] text-[var(--rdp-timeline-text)]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>
        ) : (
          /* ---------- Details (structure mirrors the real app:
             plain rows first, then Sender / Recipient blocks) ---------- */
          <section className="mt-[2px] flex flex-col">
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
              <KVRow label="Status" value={displayStatus} />
            </div>

            {tx.senderName && (
              <div>
                <h2 className="mt-[30px] pb-[6px] text-[17px] font-semibold text-[var(--rdp-text)]">
                  Sender
                </h2>
                <KVRow label="Sender name" value={tx.senderName} />
                {tx.senderAccount && (
                  <KVRow
                    label="Bank account"
                    value={tx.senderAccount}
                    copyable
                    onCopy={() => copy("Bank account", tx.senderAccount!)}
                  />
                )}
                {tx.senderBank && (
                  <KVRow label="Bank name" value={tx.senderBank} />
                )}
                {tx.senderBic && <KVRow label="BIC / SWIFT" value={tx.senderBic} />}
              </div>
            )}

            {tx.recipientName && (
              <div>
                <h2 className="mt-[30px] pb-[6px] text-[17px] font-semibold text-[var(--rdp-text)]">
                  Recipient
                </h2>
                <KVRow label="Account name" value={tx.recipientName} />
                {tx.recipientAccount && (
                  <KVRow
                    label="Account number"
                    value={tx.recipientAccount}
                    copyable
                    onCopy={() =>
                      copy("Account number", tx.recipientAccount!)
                    }
                  />
                )}
                {tx.recipientBic && (
                  <KVRow label="BIC" value={tx.recipientBic} />
                )}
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
    <div className="flex items-start justify-between gap-4 py-3">
      <span className="shrink-0 text-[14px] leading-[20px] text-[var(--rdp-kv-label)]">
        {label}
      </span>
      <span
        className={cn(
          "flex min-w-0 items-center gap-1.5 break-all text-right text-[14px] font-medium leading-[20px] text-[var(--rdp-text)]",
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
            <Copy
              className="h-3.5 w-3.5 text-[var(--rdp-timeline-text)]"
              strokeWidth={2}
            />
          </button>
        )}
      </span>
    </div>
  );
}

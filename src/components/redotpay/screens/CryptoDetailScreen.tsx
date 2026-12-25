"use client";

import { ArrowLeft, ChevronRight, CircleHelp, Copy, Minus } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount } from "@/lib/redotpay/format";
import { statusColor } from "../brand";
import { cn } from "@/lib/utils";
import type { Transaction } from "@/lib/redotpay/types";

/* ============================================================
   Crypto transfer details — pixel-matched to IMG_7081/7082:

   • 58px hero circle on --rdp-tx-circle with a thin minus bar
     (Withdraw) or right arrow (Receive); gray 15px title
     ("Withdraw" / "Received from deki"), 32px bold net amount
     (-277.00 after the 2.00 fee), 14px green status.
   • Withdraw only: 50px paper-plane promo banner (blue-gray→pink
     gradient, rounded 13) between the status and the divider, plus
     a "Transaction details" heading under the divider.
   • Receive: divider straight after the status, rows directly.
   • Rows: no hairlines — spacing only (label gray / value black,
     right-aligned, break-all; copy icons; Txid underlined).
   ============================================================ */

export function CryptoDetailScreen() {
  const tx = useRdp((s) => s.activeTx);
  if (!tx || tx.kind !== "crypto") return null;

  const isWithdraw = tx.icon === "withdraw";

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      {/* ---------- Top bar: back (+ outline help on withdraw) ---------- */}
      <Header showHelp={isWithdraw} />

      <div className="flex-1 px-4 pb-16">
        {/* ---------- Hero (pixel-measured ink gaps: circle→title 14,
             title→amount 22, amount→status 21; top pad 2 withdraw /
             15 receive — exactly as the two originals) ---------- */}
        <section
          className={cn(
            "flex flex-col items-center",
            isWithdraw ? "pt-[2px]" : "pt-[15px]"
          )}
        >
          <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[var(--rdp-tx-circle)]">
            {isWithdraw ? (
              <Minus
                className="h-[30px] w-[30px] text-[var(--rdp-text)]"
                strokeWidth={1.4}
              />
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-[27px] w-[27px] text-[var(--rdp-text)]"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            )}
          </span>
          <h1 className="mt-[9px] text-[15px] font-normal text-[var(--rdp-text-soft)]">
            {tx.cryptoTitle}
          </h1>
          <p className="mt-[2px] text-[32px] font-bold tracking-tight text-[var(--rdp-text)]">
            {fmtAmount(tx.headerAmount ?? tx.amount)} {tx.currency}
          </p>
          <p className={cn("mt-[1px] text-[14px] font-normal", statusColor(tx.status))}>
            {tx.status}
          </p>
        </section>

        {/* ---------- Promo banner (Withdraw only — IMG_7081) ---------- */}
        {tx.showBanner && <PromoBanner />}

        {/* ---------- Divider ---------- */}
        <div
          className={cn(
            "h-px bg-[var(--rdp-divider-solid)]",
            tx.showBanner ? "mt-[42px]" : "mt-[20px]"
          )}
        />

        {/* ---------- Rows ---------- */}
        {isWithdraw ? (
          <>
            <h2 className="mt-[31px] text-[17px] font-bold text-[var(--rdp-text)]">
              Transaction details
            </h2>
            <WithdrawRows tx={tx} />
          </>
        ) : (
          <ReceiveRows tx={tx} />
        )}
      </div>
    </div>
  );
}

/* ---------- Header: back arrow (+ help circle on withdraw) ---------- */
function Header({ showHelp }: { showHelp: boolean }) {
  const closeScreen = useRdp((s) => s.closeScreen);
  const showToast = useRdp((s) => s.showToast);
  return (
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
        {showHelp && (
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
        )}
      </div>
    </header>
  );
}

/* ---------- Paper-plane promo banner (50px, gradient) ---------- */
function PromoBanner() {
  const showToast = useRdp((s) => s.showToast);
  return (
    <button
      onClick={() => showToast("No transfer fee on your first transfer")}
      className="mt-[31px] flex h-[50px] w-full items-center gap-[11px] rounded-[13px] bg-[linear-gradient(to_right,#F7F9FE_0%,#FCECF0_100%)] px-[12px] text-left active:opacity-85 dark:bg-[linear-gradient(to_right,#23262E_0%,#3B2531_100%)]"
    >
      {/* 3D folded paper plane (two-tone red, up-right, with the
          silver ball tucked behind the fold — like the real app) */}
      <svg
        viewBox="0 0 24 23"
        className="h-[19px] w-[20px] shrink-0"
        aria-hidden="true"
      >
        <path
          d="M21.6 2.2 2.7 10.9c-.9.4-.9 1.1.1 1.4l4.5 1.5 1.7 5c.2.6.9.8 1.4.3l2.5-2.5 4.6 3.4c.6.4 1.3.1 1.5-.6L23 3.4c.2-.9-.4-1.5-1.4-1.2Z"
          fill="#E04B4B"
        />
        <path
          d="M8.4 14.5 19.2 5c.2-.2.5.1.3.3l-7.7 8.3-.3 3.2-.9-2.1-.2-.2Z"
          fill="#C03939"
        />
        <circle cx="8.1" cy="6.1" r="2.2" fill="#FFFFFF" opacity="0.9" />
      </svg>
      <span className="flex-1 text-[14px] font-normal leading-[1.35] text-[var(--rdp-text)]">
        Send any currency worldwide. No transfer fee on your first transfer.
      </span>
      <ChevronRight
        className="h-[18px] w-[18px] shrink-0 text-[var(--rdp-text)]"
        strokeWidth={2}
      />
    </button>
  );
}

/* ---------- Withdraw rows (IMG_7081) ---------- */
function WithdrawRows({ tx }: { tx: Transaction }) {
  const copy = useCopy();
  return (
    <div className="mt-[18px] flex flex-col gap-[16px]">
      <KVRow label="Type" value="Withdraw" />
      <KVRow label="Network" value={tx.network ?? "—"} />
      {tx.address && (
        <KVRow
          label="Address"
          value={tx.address}
          copyable
          onCopy={() => copy("Address", tx.address!)}
        />
      )}
      <KVRow
        label="Amount"
        value={`${fmtGross(tx.amount)} ${tx.currency}`}
      />
      <KVRow label="Created on" value={tx.createdFull ?? "—"} />
      <KVRow label="Fee" value={`${fmtGross(tx.fee ?? 0)} ${tx.currency}`} />
      {tx.txid && (
        <KVRow
          label="Txid"
          value={tx.txid}
          linked
          copyable
          onCopy={() => copy("Txid", tx.txid!)}
        />
      )}
      {tx.txRefId && (
        <KVRow
          label="Transaction ID"
          value={tx.txRefId}
          copyable
          onCopy={() => copy("Transaction ID", tx.txRefId!)}
        />
      )}
    </div>
  );
}

/* ---------- Receive rows (IMG_7082) ---------- */
function ReceiveRows({ tx }: { tx: Transaction }) {
  const copy = useCopy();
  return (
    <div className="mt-[21px] flex flex-col gap-[16px]">
      <KVRow label="Type" value="Receive" />
      {tx.sender && <KVRow label="Sender" value={tx.sender} />}
      {tx.senderUid && <KVRow label="UID" value={tx.senderUid} />}
      <KVRow
        label="Amount"
        value={`${fmtGross(tx.amount)} ${tx.currency}`}
      />
      <KVRow label="Fee" value={`${fmtGross(tx.fee ?? 0)} ${tx.currency}`} />
      <KVRow label="Created on" value={tx.createdFull ?? "—"} />
      {tx.orderId && (
        <KVRow
          label="Order ID"
          value={tx.orderId}
          copyable
          onCopy={() => copy("Order ID", tx.orderId!)}
        />
      )}
    </div>
  );
}

/* ---------- Shared bits ---------- */

/** Unsigned fixed 2-decimals ("279.00") for the Amount / Fee rows. */
function fmtGross(n: number): string {
  return Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function useCopy() {
  const showToast = useRdp((s) => s.showToast);
  return (label: string, value: string) => {
    try {
      navigator.clipboard.writeText(value);
      showToast(`${label} copied`);
    } catch {
      showToast("Copy not available");
    }
  };
}

function KVRow({
  label,
  value,
  copyable,
  onCopy,
  linked,
}: {
  label: string;
  value: string;
  copyable?: boolean;
  onCopy?: () => void;
  /** Txid renders underlined (link-like) in the real app. */
  linked?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="shrink-0 text-[15px] font-normal text-[var(--rdp-text-2)]">
        {label}
      </span>
      <span className="flex min-w-0 items-start gap-1.5 text-right text-[15px] font-normal tracking-[-0.015em] text-[var(--rdp-text)]">
        <span className={cn("min-w-0 flex-1 break-all", linked && "underline")}>
          {value}
        </span>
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

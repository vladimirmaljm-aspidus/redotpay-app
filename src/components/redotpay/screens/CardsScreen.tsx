"use client";

import { useState } from "react";
import {
  Eye,
  Snowflake,
  SlidersHorizontal,
  Settings,
  Plus,
  X,
  BarChart3,
  MoreHorizontal,
  Wallet,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount, fmtShortTime } from "@/lib/redotpay/format";
import { statusColor } from "../brand";
import { TxIcon } from "../ui/TxIcon";
import { AppleGlyph } from "../ui/AppleGlyph";
import { cn } from "@/lib/utils";

export function CardsScreen() {
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const showToast = useRdp((s) => s.showToast);
  const cardRevealed = useRdp((s) => s.cardRevealed);
  const setCardRevealed = useRdp((s) => s.setCardRevealed);
  const [proBanner, setProBanner] = useState(true);

  if (!data) return null;
  const { card, transactions } = data;

  const cardActions = [
    {
      label: "View",
      icon: Eye,
      onClick: () => setCardRevealed(!cardRevealed),
    },
    {
      label: "Freeze",
      icon: Snowflake,
      onClick: () => showToast("Card frozen", "info"),
    },
    {
      label: "Limit",
      icon: SlidersHorizontal,
      onClick: () => showToast("Spending limits"),
    },
    {
      label: "Settings",
      icon: Settings,
      onClick: () => showToast("Card settings"),
    },
  ];

  return (
    <div className="rdp-fade-up flex flex-col gap-6 px-4 pb-44 pt-safe">
      {/* ---------- Header ---------- */}
      <header className="flex items-center justify-between">
        <h1 className="text-[28px] font-bold tracking-tight text-[var(--rdp-text)]">Cards</h1>
        <div className="flex items-center gap-2.5">
          <button
            aria-label="Card style"
            onClick={() => showToast("Card styles")}
            className="rdp-circle flex h-9 w-9 items-center justify-center active:opacity-70"
          >
            <span
              className="h-[18px] w-[18px] rounded-full"
              style={{
                background:
                  "conic-gradient(#EB0028 0 25%, #F5A623 25% 50%, #34C759 50% 75%, #7085CB 75% 100%)",
              }}
            />
          </button>
          <button
            aria-label="Manage cards"
            onClick={() => showToast("Manage cards")}
            className="rdp-circle flex h-9 w-9 items-center justify-center active:opacity-70"
          >
            <Wallet className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.8} />
          </button>
          <button
            aria-label="Add card"
            onClick={() => openScreen("under-review")}
            className="rdp-circle flex h-9 w-9 items-center justify-center active:opacity-70"
          >
            <Plus className="h-[19px] w-[19px] text-[var(--rdp-text)]" strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* ---------- Card visual (flat periwinkle Visa, like the real app) ---------- */}
      <section>
        <div
          className="relative aspect-[1.6/1] w-full overflow-hidden rounded-[24px] p-5"
          style={{ background: "#7B85D6" }}
        >
          {/* Subtle diagonal sheen */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.10) 100%)",
            }}
          />

          {/* RedotPay logo top-left (official white wordmark) */}
          <div className="relative flex h-6 items-center">
            <img
              src="/brand/redotpay-logo-white.png"
              alt="RedotPay"
              className="h-[15px] w-auto select-none"
              draggable={false}
            />
          </div>

          {/* Masked number bottom-left / VISA bottom-right */}
          <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
            <span className="text-[18px] font-semibold tracking-[0.14em] text-white">
              {cardRevealed ? "4859 •••• •••• 7867" : "•• 7867"}
            </span>
            <span className="text-[19px] font-bold italic tracking-tight text-white">
              VISA
            </span>
          </div>
        </div>

        {/* Action row */}
        <div className="mt-5 flex items-start justify-between px-3">
          {cardActions.map(({ label, icon: Icon, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="flex w-[64px] flex-col items-center gap-2 active:opacity-70"
              aria-label={label}
            >
              <span className="rdp-circle flex h-[52px] w-[52px] items-center justify-center">
                <Icon className="h-[21px] w-[21px] text-[var(--rdp-text)]" strokeWidth={1.8} />
              </span>
              <span className="text-[12.5px] font-medium text-[var(--rdp-text)]">{label}</span>
            </button>
          ))}
        </div>

        {/* Apple Wallet status — plain row, no box (like the real app) */}
        <button
          onClick={() => showToast("Already added to Apple Wallet")}
          className="mt-4 flex w-full items-center justify-center gap-2.5 active:opacity-70"
        >
          <span className="flex items-center gap-1 rounded-md bg-white px-1.5 py-0.5">
            <AppleGlyph className="h-3.5 w-3.5 fill-black" />
            <span className="text-[13px] font-semibold text-black">Pay</span>
          </span>
          <span className="text-[14px] text-[var(--rdp-text-2)]">Added to Apple Wallet</span>
        </button>
      </section>

      {/* ---------- PRO promo banner ---------- */}
      {proBanner && (
        <section className="rdp-pro-gradient relative flex items-center gap-3 overflow-hidden rounded-2xl px-4 py-3.5">
          <span className="rounded-md bg-gradient-to-b from-[#9B5CFF] to-[#6E2BD9] px-2 py-1 text-[11px] font-extrabold tracking-wide text-white">
            PRO
          </span>
          <p className="flex-1 text-[13.5px] font-semibold leading-snug text-white">
            Join RedotPay Pro for 3% cashback!
          </p>
          <span className="flex shrink-0 items-center gap-1.5">
            <span className="flex items-center gap-0.5 rounded-md border border-white/40 px-1.5 py-0.5">
              <AppleGlyph className="h-[11px] w-[11px] fill-white" />
              <span className="text-[11px] font-bold text-white">Pay</span>
            </span>
            <span className="flex items-center gap-0.5 rounded-md border border-white/40 px-1.5 py-0.5">
              <svg viewBox="0 0 24 24" className="h-[11px] w-[11px]" aria-hidden="true">
                <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.45a5.5 5.5 0 0 1-2.4 3.62v3h3.88c2.27-2.1 3.57-5.18 3.57-8.8Z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.92l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.1-6.7-4.94H1.28v3.1A12 12 0 0 0 12 24Z" />
                <path fill="#FBBC05" d="M5.3 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.28a12 12 0 0 0 0 10.78l4.02-3.1Z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43A11.98 11.98 0 0 0 12 0 12 12 0 0 0 1.28 6.61l4.02 3.1c.93-2.84 3.58-4.96 6.7-4.96Z" />
              </svg>
              <span className="text-[11px] font-bold text-white">Pay</span>
            </span>
          </span>
          <button
            aria-label="Dismiss"
            onClick={() => setProBanner(false)}
            className="flex h-7 w-7 items-center justify-center"
          >
            <X className="h-4 w-4 text-white" strokeWidth={2.2} />
          </button>
        </section>
      )}

      {/* ---------- Transactions ---------- */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-semibold text-[var(--rdp-text)]">Transactions</h2>
          <div className="flex items-center gap-2.5">
            <button
              aria-label="Statistics"
              onClick={() => showToast("Statistics")}
              className="flex h-8 w-8 items-center justify-center active:opacity-70"
            >
              <BarChart3 className="h-[18px] w-[18px] text-[var(--rdp-text-2)]" strokeWidth={2} />
            </button>
            <button
              aria-label="More"
              onClick={() => openScreen("transactions")}
              className="rdp-circle flex h-8 w-8 items-center justify-center"
            >
              <MoreHorizontal className="h-4 w-4 text-[var(--rdp-text)]" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="mt-1">
          <p className="py-2 text-[13px] font-semibold text-[var(--rdp-text-2)]">Tue, Dec 22</p>
          {transactions
            .filter((t) => t.cardLast4)
            .slice(0, 3)
            .map((tx) => (
              <button
                key={tx.id}
                onClick={() => openScreen("tx-detail", tx)}
                className="flex w-full items-center gap-3 py-3 text-left active:opacity-70"
              >
                <TxIcon icon={tx.icon} size={44} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold text-[var(--rdp-text)]">
                    {tx.merchant}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">
                    2026-12-22 {fmtShortTime(tx.timestamp)}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={cn(
                      "text-[15px] font-semibold",
                      tx.amount < 0 ? "text-[var(--rdp-text)]" : "text-[var(--rdp-green)]"
                    )}
                  >
                    {fmtAmount(tx.amount)} {tx.currency}
                  </p>
                  <p className={cn("mt-0.5 text-[12px] font-medium", statusColor(tx.status))}>
                    {tx.status}
                  </p>
                </div>
              </button>
            ))}
        </div>
      </section>
    </div>
  );
}

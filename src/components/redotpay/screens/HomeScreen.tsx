"use client";

import { useState, useRef, useEffect } from "react";
import {
  Bell,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowDown,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Check,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtBalance, fmtAmount, fmtListTime } from "@/lib/redotpay/format";
import { AvatarLion, AvatarBear, UsdtBadge, AedBadge, statusColor, GiftFilled } from "../brand";
import { TxIcon } from "../ui/TxIcon";
import { IconQrFilled, IconScanFrame } from "../ui/NavIcons";
import { cn } from "@/lib/utils";
import type { Transaction } from "@/lib/redotpay/types";

export function HomeScreen() {
  const data = useRdp((s) => s.data);
  const hideBalance = useRdp((s) => s.hideBalance);
  const toggleHideBalance = useRdp((s) => s.toggleHideBalance);
  const openScreen = useRdp((s) => s.openScreen);
  const showToast = useRdp((s) => s.showToast);

  if (!data) return null;
  const { profile, card, transactions, recipients, rates } = data;
  const unreadCount = data.notifications.filter((n) => !n.read).length;

  return (
    <div className="rdp-fade-up flex flex-col gap-7 px-4 pb-40 pt-3">
      {/* ---------- Header: avatar | Invite + bell ---------- */}
      <header className="flex items-center justify-between">
        <button
          aria-label="Profile"
          onClick={() => openScreen("profile")}
          className="active:opacity-70"
        >
          <AvatarLion size={44} />
        </button>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => showToast("Invite friends, earn rewards")}
            className="rdp-chip flex h-9 items-center gap-1.5 px-3.5 active:opacity-70"
          >
            <span className="text-[13px] font-medium text-[var(--rdp-text)]">
              Invite
            </span>
            <GiftFilled className="h-[16px] w-[16px] text-[var(--rdp-text)]" />
          </button>
          <button
            aria-label="Notifications"
            onClick={() => openScreen("notifications")}
            className="rdp-chip-float relative flex h-9 w-9 items-center justify-center active:opacity-70"
          >
            <Bell className="h-[18px] w-[18px] text-[var(--rdp-text)]" strokeWidth={1.8} />
            {unreadCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-[7px] top-[7px] h-[8px] w-[8px] rounded-full bg-[var(--rdp-scan-red)]"
              />
            )}
          </button>
        </div>
      </header>

      {/* ---------- Balance block (left-aligned, Deposit pill on right) ---------- */}
      <section className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <button
            onClick={toggleHideBalance}
            className="flex items-center gap-1.5 text-[var(--rdp-text-2)] active:opacity-70"
            aria-label={hideBalance ? "Show balance" : "Hide balance"}
          >
            <span className="text-[14px]">Est. total value</span>
            {hideBalance ? (
              <EyeOff className="h-4 w-4" strokeWidth={1.8} />
            ) : (
              <Eye className="h-4 w-4" strokeWidth={1.8} />
            )}
          </button>
          <CurrencyPicker
            hideBalance={hideBalance}
            balance={fmtBalance(profile.totalValue)}
            currency={profile.currency}
          />
        </div>
        <button
          onClick={() => openScreen("deposit")}
          className="rdp-btn-deposit mb-1.5 flex h-[42px] shrink-0 items-center px-6 text-[15px]"
        >
          Deposit
        </button>
      </section>

      {/* ---------- Action circles: Scan / Receive / Send / More ---------- */}
      <section className="flex items-start justify-between px-3">
        <ActionCircle
          label="Scan"
          red
          size={64}
          onClick={() => openScreen("scan")}
          icon={<IconScanFrame className="h-[28px] w-[28px] text-white" />}
        />
        <ActionCircle
          label="Receive"
          onClick={() => openScreen("receive")}
          icon={<IconQrFilled className="h-[27px] w-[27px] text-[var(--rdp-text)]" />}
        />
        <ActionCircle
          label="Send"
          onClick={() => openScreen("send")}
          icon={<ArrowRight className="h-7 w-7 text-[var(--rdp-text)]" strokeWidth={2} />}
        />
        <ActionCircle
          label="More"
          onClick={() => openScreen("more")}
          icon={<MoreHorizontal className="h-7 w-7 text-[var(--rdp-text)]" strokeWidth={2} />}
        />
      </section>

      {/* ---------- Promo carousel (full-width cards) ---------- */}
      <section>
        <div className="rdp-scroll-x hide-scrollbar -mx-4 gap-3 px-4">
          {/* Card 1 — $20 ticket */}
          <div className="rdp-promo-gradient relative flex h-[104px] w-full shrink-0 items-center justify-between overflow-hidden rounded-3xl pl-5 pr-4">
            <div className="z-10">
              <p className="whitespace-nowrap text-[10.5px] font-medium text-white/85">
                Send crypto, receive cash
              </p>
              <p className="mt-[3px] whitespace-nowrap text-[13.5px] font-semibold leading-snug text-white">
                0 fees on your first transfer
              </p>
            </div>
            {/* $20 ticket illustration (1:1 with the real app) */}
            <Ticket20 className="relative z-10 mr-1 h-[46px] w-auto shrink-0" />
          </div>
        </div>
        {/* Dots */}
        <div className="mt-[11px] flex justify-center items-center gap-[7px]">
          <span className="h-[3px] w-[10px] rounded-full bg-white/85" />
          <span className="h-[3px] w-[3px] rounded-full bg-white/30" />
          <span className="h-[3px] w-[3px] rounded-full bg-white/30" />
          <span className="h-[3px] w-[3px] rounded-full bg-white/30" />
        </div>
      </section>

      {/* ---------- Recent recipients ---------- */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="rdp-h2">Recent recipients</h2>
          <button
            onClick={() => useRdp.getState().setTab("recipients")}
            className="flex items-center text-[var(--rdp-text-2)] active:opacity-70"
            aria-label="All recipients"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
        <div className="mt-3 flex items-center gap-4">
          {recipients.map((r) => (
            <button
              key={r.id}
              onClick={() => openScreen("send")}
              className="flex flex-col items-center gap-1.5 active:opacity-70"
            >
              <AvatarBear size={60} />
              <span className="text-[12.5px] text-[var(--rdp-text)]">{r.name}</span>
            </button>
          ))}
          <button
            onClick={() => showToast("Add recipient")}
            className="flex flex-col items-center gap-1.5 active:opacity-70"
            aria-label="Add recipient"
          >
            <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 border-dashed border-[var(--rdp-text-3)]">
              <span className="text-[26px] font-light text-[var(--rdp-text-2)]">+</span>
            </span>
            <span className="text-[12.5px] text-[var(--rdp-text-2)]">Add</span>
          </button>
        </div>
      </section>

      {/* ---------- Recent transactions ---------- */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="rdp-h2">Recent transactions</h2>
          <button
            onClick={() => openScreen("transactions")}
            className="flex items-center text-[var(--rdp-text-2)] active:opacity-70"
            aria-label="All transactions"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
        <div className="mt-2 flex flex-col">
          {transactions.slice(0, 2).map((tx) => (
            <HomeTxRow key={tx.id} tx={tx} />
          ))}
        </div>
      </section>

      {/* ---------- Send (swap widget) ---------- */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="rdp-h2">Send</h2>
          <button
            onClick={() => openScreen("send")}
            className="flex items-center text-[var(--rdp-text-2)] active:opacity-70"
            aria-label="All send options"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
        <div className="mt-3 rdp-card p-4">
          <SwapWidget />
        </div>
      </section>

      {/* ---------- Discover more ---------- */}
      <section>
        <h2 className="rdp-h2">Discover more</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <DiscoverTile
            title="RedotPay Pro"
            sub="3% cashback on all spends"
            onClick={() => openScreen("under-review")}
          />
          <DiscoverTile
            title="Referral rewards"
            sub="Invite friends, earn $20"
            onClick={() => showToast("Invite friends, earn rewards")}
          />
        </div>
      </section>
    </div>
  );
}

/* ---------- Home transaction row ---------- */
function HomeTxRow({ tx }: { tx: Transaction }) {
  const openScreen = useRdp((s) => s.openScreen);
  return (
    <button
      onClick={() => openScreen(tx.kind === "deposit" ? "deposit-detail" : "tx-detail", tx)}
      className="flex w-full items-center gap-3 py-3.5 text-left active:opacity-70"
    >
      <TxIcon icon={tx.icon} size={44} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium text-[var(--rdp-text)]">
          {tx.merchant}
        </p>
        {tx.cardLast4 && (
          <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">·· {tx.cardLast4}</p>
        )}
        <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">
          {fmtListTime(tx.timestamp)}
        </p>
      </div>
      <div className="text-right">
        <p
          className={cn(
            "text-[15px] font-semibold",
            tx.amount > 0 && tx.status === "Cleared"
              ? "text-[var(--rdp-green)]"
              : "text-[var(--rdp-text)]"
          )}
        >
          {fmtAmount(tx.amount)} {tx.currency}
        </p>
        <p className={cn("mt-0.5 text-[12px]", statusColor(tx.status))}>
          {tx.status}
        </p>
      </div>
    </button>
  );
}

/* ---------- Swap widget (USDT → AED) — matches the real app ---------- */
export function SwapWidget() {
  const data = useRdp((s) => s.data);
  const showToast = useRdp((s) => s.showToast);
  const [notional, setNotional] = useState(data ? String(data.rates.swapNotional) : "100000");

  if (!data) return null;
  const { rates } = data;
  const num = parseFloat(notional.replace(/,/g, "")) || 0;
  // Truncate (not round) — matches the real app's 366,208.84 display.
  const receive = Math.max(
    0,
    Math.floor((num - rates.swapFeeUsdt) * rates.usdtAed * 100) / 100
  );

  return (
    <div className="flex flex-col gap-3">
      {/* Sell row: USDT (inset, darker than card) */}
      <div className="flex items-center justify-between rounded-2xl bg-[var(--rdp-widget-inset)] px-4 py-3.5">
        <button
          className="flex items-center gap-2.5 active:opacity-70"
          onClick={() => showToast("Select token")}
          aria-label="Sell token"
        >
          <UsdtBadge size={34} />
          <span className="text-[16px] font-semibold text-[var(--rdp-text)]">USDT</span>
          <ChevronDown className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
        </button>
        <input
          value={
            num > 0
              ? num.toLocaleString("en-US", { maximumFractionDigits: 2 })
              : notional
          }
          onChange={(e) => setNotional(e.target.value.replace(/[^0-9.]/g, ""))}
          inputMode="decimal"
          placeholder="0"
          aria-label="Amount to send"
          className="w-[45%] bg-transparent text-right text-[18px] font-semibold text-[var(--rdp-text-2)] outline-none placeholder:text-[var(--rdp-text-3)]"
        />
      </div>

      {/* Swap divider — single down arrow */}
      <div className="relative flex justify-center">
        <div className="absolute inset-x-0 top-1/2 h-[0.5px] bg-[var(--rdp-divider)]" />
        <button
          aria-label="Swap direction"
          onClick={() => showToast("Direction swapped")}
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[var(--rdp-surface)] bg-[var(--rdp-widget-inset)] active:opacity-70"
        >
          <ArrowDown className="h-[18px] w-[18px] text-[var(--rdp-text)]" strokeWidth={2.2} />
        </button>
      </div>

      {/* Buy row: AED (inset) */}
      <div className="flex items-center justify-between rounded-2xl bg-[var(--rdp-widget-inset)] px-4 py-3.5">
        <button
          className="flex items-center gap-2.5 active:opacity-70"
          onClick={() => showToast("Select token")}
          aria-label="Receive token"
        >
          <AedBadge size={34} />
          <span className="text-[16px] font-semibold text-[var(--rdp-text)]">AED</span>
          <ChevronDown className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
        </button>
        <p className="text-right text-[18px] font-semibold text-[var(--rdp-text-2)]">
          {receive.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>

      {/* Rate / fees — one inset card, two columns with divider */}
      <div className="flex items-stretch rounded-2xl bg-[var(--rdp-widget-inset)] px-4 py-3">
        <div className="flex-1">
          <p className="text-[12px] text-[var(--rdp-text-2)]">Exchange rate</p>
          <p className="mt-0.5 text-[13.5px] font-semibold text-[var(--rdp-text)]">
            1 USDT = {rates.usdtAed} AED
          </p>
        </div>
        <span className="mx-4 w-[0.5px] bg-[var(--rdp-divider)]" />
        <div className="flex-1">
          <p className="text-[12px] text-[var(--rdp-text-2)]">Includes fees</p>
          <p className="mt-0.5 text-[13.5px] font-semibold text-[var(--rdp-text)]">
            {rates.swapFeeUsdt} USDT
          </p>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={() => showToast("Transfer submitted", "success")}
        disabled={num <= 0}
        className="rdp-btn-primary h-[52px] w-full text-[16px]"
      >
        Send now
      </button>
    </div>
  );
}

/* ---------- Action circle (Scan red+larger / others theme surface) ---------- */
function ActionCircle({
  label,
  icon,
  onClick,
  red,
  size = 62,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  red?: boolean;
  size?: number;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-[64px] flex-col items-center gap-2 active:opacity-70"
      aria-label={label}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-full",
          red ? "rdp-btn-red" : "bg-[var(--rdp-surface)]"
        )}
        style={{ width: size, height: size }}
      >
        {icon}
      </span>
      <span className="text-[12.5px] font-medium text-[var(--rdp-text)]">{label}</span>
    </button>
  );
}

/* ---------- Currency picker: big balance + AED⌄ opens a small
   dropdown (USD / AED / More) like the real app. ---------- */
function CurrencyPicker({
  hideBalance,
  balance,
  currency,
}: {
  hideBalance: boolean;
  balance: string;
  currency: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const showToast = useRdp((s) => s.showToast);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <div className="relative mt-1" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-baseline gap-2 text-left active:opacity-70"
        aria-label="Select currency"
        aria-expanded={open}
      >
        <span className="text-[44px] font-bold leading-none tracking-tight text-[var(--rdp-text)]">
          {hideBalance ? "••••••" : balance}
        </span>
        <span className="flex items-center gap-0.5 text-[17px] font-semibold text-[var(--rdp-text)]">
          {currency}
          <ChevronDown className="h-4 w-4 text-[var(--rdp-text)]" strokeWidth={2.2} />
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-[140px] overflow-hidden rounded-3xl bg-[var(--rdp-float-bg)] py-1.5 shadow-[var(--rdp-shadow-float)]">
          {["USD", "AED"].map((c) => (
            <button
              key={c}
              onClick={() => {
                setOpen(false);
                showToast(c === "AED" ? "Currency: AED" : `Currency: ${c}`);
              }}
              className="flex w-full items-center justify-between px-5 py-2.5 text-left active:opacity-60"
            >
              <span
                className={cn(
                  "text-[15px]",
                  c === currency
                    ? "font-semibold text-[var(--rdp-text)]"
                    : "font-normal text-[var(--rdp-text-2)]"
                )}
              >
                {c}
              </span>
              {c === currency && (
                <Check className="h-4 w-4 text-[var(--rdp-text)]" strokeWidth={2.4} />
              )}
            </button>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              showToast("More currencies");
            }}
            className="flex w-full items-center justify-between px-5 py-2.5 text-left active:opacity-60"
          >
            <span className="text-[15px] text-[var(--rdp-text-2)]">More</span>
            <ChevronRight className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- $20 ticket illustration (matches the real app banner) ---------- */
function Ticket20({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tk-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0436F" />
          <stop offset="55%" stopColor="#E84855" />
          <stop offset="100%" stopColor="#F9736B" />
        </linearGradient>
        <clipPath id="tk-clip">
          {/* ticket with notches on top & bottom at the perforation */}
          <path d="M38 14 h96 a12 12 0 0 1 12 12 v28 a9 9 0 0 0 0 18 v22 a12 12 0 0 1 -12 12 h-96 a12 12 0 0 1 -12 -12 v-22 a9 9 0 0 0 0 -18 v-28 a12 12 0 0 1 12 -12 z" />
        </clipPath>
      </defs>
      {/* paper plane peeking behind bottom-right */}
      <g transform="rotate(26 132 96)">
        <path d="M112 84 L156 70 L130 108 Z" fill="#C9CDD6" />
        <path d="M130 108 L137 89 L156 70 Z" fill="#8F95A3" />
      </g>
      {/* ticket body — tilts up to the right like the original */}
      <g transform="rotate(5 90 60)" clipPath="url(#tk-clip)">
        <rect x="20" y="8" width="136" height="104" fill="url(#tk-body)" />
        {/* perforation */}
        <line
          x1="108"
          y1="12"
          x2="108"
          y2="108"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeDasharray="5.5 5.5"
          opacity="0.95"
        />
        {/* subtle sheen */}
        <path d="M20 8 L74 8 L40 112 L20 112 Z" fill="#FFFFFF" opacity="0.10" />
      </g>
      {/* $20 in gold — together on the stub */}
      <g transform="rotate(5 74 60)">
        <text
          x="74"
          y="72"
          textAnchor="middle"
          fontSize="33"
          fontWeight="800"
          fill="#FFD35C"
          letterSpacing="0.5"
        >
          $20
        </text>
      </g>
    </svg>
  );
}

/* ---------- Discover tile ---------- */
function DiscoverTile({
  title,
  sub,
  onClick,
}: {
  title: string;
  sub: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rdp-card flex flex-col gap-1 p-4 text-left active:opacity-70"
    >
      <span className="text-[15px] font-semibold text-[var(--rdp-text)]">{title}</span>
      <span className="text-[12.5px] text-[var(--rdp-text-2)]">{sub}</span>
    </button>
  );
}

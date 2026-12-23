"use client";

import { useState } from "react";
import {
  Bell,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowDown,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Plus,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtBalance, fmtAmount, fmtShortTime } from "@/lib/redotpay/format";
import { AvatarLion, AvatarBear, UsdtBadge, AedBadge, statusColor } from "../brand";
import { TxIcon } from "../ui/TxIcon";
import { IconQrFilled, IconScanFrame } from "../ui/NavIcons";
import { Gift } from "lucide-react";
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

  return (
    <div className="rdp-fade-up flex flex-col gap-6 px-4 pb-44 pt-3">
      {/* ---------- Header: avatar | Invite + bell (pixel-matched
           sizes: avatar 37, pill 32 h on #1A1A1A, bell 33 on #141414) ---------- */}
      <header className="flex items-center justify-between">
        <button
          aria-label="Profile"
          onClick={() => openScreen("profile")}
          className="active:opacity-70"
        >
          <AvatarLion size={37} />
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast("Invite friends, earn rewards")}
            className="flex h-[32px] items-center gap-1.5 rounded-full bg-[var(--rdp-header-circle)] px-[15px] active:opacity-70"
          >
            <span className="text-[13px] font-medium text-[var(--rdp-text)]">
              Invite
            </span>
            <Gift className="h-[16px] w-[16px] text-[var(--rdp-text)]" strokeWidth={1.8} />
          </button>
          <button
            aria-label="Notifications"
            onClick={() => openScreen("notifications")}
            className="flex h-[33px] w-[33px] items-center justify-center rounded-full bg-[var(--rdp-bell-bg)] active:opacity-70"
          >
            <Bell className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.7} />
          </button>
        </div>
      </header>

      {/* ---------- Balance block (pixel-matched: label 13.5 regular,
           number 40 bold, AED hanging at the number's foot, Deposit 78x33) ---------- */}
      <section className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <button
            onClick={toggleHideBalance}
            className="flex items-center gap-1 text-[var(--rdp-text-2)] active:opacity-70"
            aria-label={hideBalance ? "Show balance" : "Hide balance"}
          >
            <span className="text-[13.5px] font-normal">Est. total value</span>
            {hideBalance ? (
              <EyeOff className="h-[13px] w-[13px]" strokeWidth={1.7} />
            ) : (
              <Eye className="h-[13px] w-[13px]" strokeWidth={1.7} />
            )}
          </button>
          <button
            onClick={() => showToast("Currency: AED")}
            className="mt-[13px] flex items-start gap-[6px] text-left active:opacity-70"
          >
            <span className="text-[46px] font-bold leading-none tracking-tight text-[var(--rdp-text)]">
              {hideBalance ? "••••••" : fmtBalance(profile.totalValue)}
            </span>
            <span className="flex items-center gap-0.5 self-end pb-0 text-[14px] font-semibold text-[var(--rdp-text)]">
              {profile.currency}
              <ChevronDown className="h-[13px] w-[13px] text-[var(--rdp-text)]" strokeWidth={2.2} />
            </span>
          </button>
        </div>
        <button
          onClick={() => openScreen("deposit")}
          className="rdp-btn-deposit mb-[2px] flex h-[33px] shrink-0 items-center px-[25px] text-[14px]"
        >
          Deposit
        </button>
      </section>

      {/* ---------- Action circles: all 62px (pixel-measured),
           Scan is the same size — only the color differs ---------- */}
      <section className="flex items-start justify-between px-2">
        <ActionCircle
          label="Scan"
          red
          size={62}
          onClick={() => openScreen("scan")}
          icon={<IconScanFrame className="h-[28px] w-[28px] text-white" />}
        />
        <ActionCircle
          label="Receive"
          size={62}
          onClick={() => openScreen("receive")}
          icon={<IconQrFilled className="h-[27px] w-[27px] text-[var(--rdp-text)]" />}
        />
        <ActionCircle
          label="Send"
          size={62}
          onClick={() => openScreen("send")}
          icon={<ArrowRight className="h-[26px] w-[26px] text-[var(--rdp-text)]" strokeWidth={2} />}
        />
        <ActionCircle
          label="More"
          size={62}
          onClick={() => openScreen("more")}
          icon={<MoreHorizontal className="h-[26px] w-[26px] text-[var(--rdp-text)]" strokeWidth={1.8} />}
        />
      </section>

      {/* ---------- Promo carousel (100px tall, radius 19, horizontal
           navy→maroon gradient — pixel-matched) ---------- */}
      <section>
        <div className="rdp-scroll-x hide-scrollbar -mx-4 gap-3 px-4">
          {/* Card 1 — $20 ticket */}
          <div
            className="relative flex h-[100px] w-full shrink-0 items-center justify-between overflow-hidden rounded-[19px] pl-[17px] pr-4"
            style={{
              background: "linear-gradient(to right, #182747 0%, #411A29 100%)",
            }}
          >
            <div className="z-10">
              <p className="whitespace-nowrap text-[11px] font-normal text-[#CACACA]">
                Send crypto, receive cash
              </p>
              <p className="mt-[6px] whitespace-nowrap text-[13.5px] font-semibold leading-snug text-[#F8F8FA]">
                0 fees on your first transfer
              </p>
            </div>
            {/* $20 ticket illustration (1:1 with the real app) */}
            <Ticket20 className="relative z-10 mr-1 h-[36px] w-auto shrink-0" />
          </div>
        </div>
        {/* Dots — dash 10x3 + three 2.5px dots, 5px gaps (measured) */}
        <div className="mt-[11px] flex justify-center items-center gap-[5px]">
          <span className="h-[2.5px] w-[10px] rounded-full bg-white/90" />
          <span className="h-[2.5px] w-[2.5px] rounded-full bg-white/35" />
          <span className="h-[2.5px] w-[2.5px] rounded-full bg-white/35" />
          <span className="h-[2.5px] w-[2.5px] rounded-full bg-white/35" />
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
        <div className="mt-3 flex items-center gap-[14px]">
          {recipients.map((r) => (
            <button
              key={r.id}
              onClick={() => openScreen("send")}
              className="flex flex-col items-center gap-[6px] active:opacity-70"
            >
              <AvatarBear size={57} />
              <span className="text-[13px] font-medium text-[var(--rdp-text)]">{r.name}</span>
            </button>
          ))}
          <button
            onClick={() => showToast("Add recipient")}
            className="flex flex-col items-center gap-[6px] active:opacity-70"
            aria-label="Add recipient"
          >
            <span className="flex h-[57px] w-[57px] items-center justify-center rounded-full border-[1.6px] border-dashed border-[var(--rdp-text-3)]">
              <Plus className="h-[19px] w-[19px] text-[var(--rdp-text-2)]" strokeWidth={2} />
            </span>
            <span className="text-[13px] font-medium text-[var(--rdp-text-2)]">Add</span>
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
        <div className="mt-3 rdp-card p-3">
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

/* ---------- Home transaction row (pixel-matched: 42px icon on
   #1A1A1A, 14px semibold merchant, 11.5px sub lines on #7A818A,
   13.5px semibold amount — white for BOTH signs, orange status) ---------- */
function HomeTxRow({ tx }: { tx: Transaction }) {
  const openScreen = useRdp((s) => s.openScreen);
  return (
    <button
      onClick={() => openScreen(tx.kind === "deposit" ? "deposit-detail" : "tx-detail", tx)}
      className="flex w-full items-center gap-[14px] py-[13px] text-left active:opacity-70"
    >
      <TxIcon icon={tx.icon} size={42} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-semibold text-[var(--rdp-text)]">
          {tx.merchant}
        </p>
        {tx.cardLast4 && (
          <p className="mt-[5px] flex items-center gap-[5px] text-[11.5px] font-normal text-[var(--rdp-tx-sub)]">
            <span className="flex items-center gap-[3px]">
              <span className="h-[3px] w-[3px] rounded-full bg-current" />
              <span className="h-[3px] w-[3px] rounded-full bg-current" />
            </span>
            {tx.cardLast4}
          </p>
        )}
        <p className="mt-[4px] text-[11.5px] font-normal text-[var(--rdp-tx-sub)]">
          {tx.timestamp.slice(0, 10)} {fmtShortTime(tx.timestamp).slice(0, 5)}
        </p>
      </div>
      <div className="text-right">
        <p className="text-[13.5px] font-semibold text-[var(--rdp-text)]">
          {fmtAmount(tx.amount)} {tx.currency}
        </p>
        <p className={cn("mt-[4px] text-[12px] font-medium", statusColor(tx.status))}>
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
    <div className="flex flex-col">
      {/* Sell row: USDT (inset, darker than card) — pixel-measured
          from IMG_7047: 24px logo circle, 14px medium label,
          ~30px amount in #565763, row 52px tall, 12px inner padding */}
      <div className="flex h-[52px] items-center justify-between rounded-2xl bg-[var(--rdp-widget-inset)] px-3">
        <button
          className="flex items-center gap-2.5 active:opacity-70"
          onClick={() => showToast("Select token")}
          aria-label="Sell token"
        >
          <UsdtBadge size={24} />
          <span className="text-[14px] font-medium text-[var(--rdp-text)]">USDT</span>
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
          className="w-[55%] bg-transparent text-right text-[30px] font-semibold leading-[34px] tracking-tight text-[#8e8e93] dark:text-[#565763] outline-none placeholder:text-[var(--rdp-text-3)]"
        />
      </div>

      {/* Swap arrow — plain white glyph centered in the 28px gap
          (no circle, no divider line — pixel-verified on IMG_7047) */}
      <div className="flex h-[28px] items-center justify-center">
        <button
          aria-label="Swap direction"
          onClick={() => showToast("Direction swapped")}
          className="flex items-center justify-center active:opacity-70"
        >
          <ArrowDown className="h-[12px] w-[12px] text-[#F8F8FA] dark:text-[#F8F8FA]" strokeWidth={2.4} />
        </button>
      </div>

      {/* Buy row: AED (inset) — 24px flag, 14px label, 30px amount */}
      <div className="flex h-[52px] items-center justify-between rounded-2xl bg-[var(--rdp-widget-inset)] px-3">
        <button
          className="flex items-center gap-2.5 active:opacity-70"
          onClick={() => showToast("Select token")}
          aria-label="Receive token"
        >
          <AedBadge size={24} />
          <span className="text-[14px] font-medium text-[var(--rdp-text)]">AED</span>
          <ChevronDown className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
        </button>
        <p className="text-right text-[30px] font-semibold leading-[34px] tracking-tight text-[#8e8e93] dark:text-[#565763]">
          {receive.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>

      {/* Rate / fees — directly on the card (NO inset), two centered
          columns, 1px #333 vertical divider only as tall as the text
          (pixel-measured: labels 12px #7A818A, values 14px white) */}
      <div className="mt-[26px] flex items-stretch">
        <div className="flex flex-1 flex-col items-center text-center">
          <p className="text-[12px] font-normal text-[var(--rdp-tx-sub)]">Exchange rate</p>
          <p className="mt-[10px] text-[14px] font-semibold text-[var(--rdp-text)]">
            1 USDT = {rates.usdtAed} AED
          </p>
        </div>
        <span className="mx-4 w-px bg-[#c7c7cc] dark:bg-[#333333]" style={{ height: 34 }} />
        <div className="flex flex-1 flex-col items-center text-center">
          <p className="text-[12px] font-normal text-[var(--rdp-tx-sub)]">Includes fees</p>
          <p className="mt-[10px] text-[14px] font-semibold text-[var(--rdp-text)]">
            {rates.swapFeeUsdt} USDT
          </p>
        </div>
      </div>

      {/* CTA — white pill, 50px, 15px label (pixel-measured) */}
      <button
        onClick={() => showToast("Transfer submitted", "success")}
        disabled={num <= 0}
        className="rdp-btn-primary mt-[22px] h-[50px] w-full text-[15px]"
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
      className="flex w-[64px] flex-col items-center gap-[7px] active:opacity-70"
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
      <span className="text-[15px] font-medium text-[var(--rdp-text)]">{label}</span>
    </button>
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

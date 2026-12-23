"use client";

import { useState } from "react";
import {
  Bell,
  Eye,
  EyeOff,
  QrCode,
  ScanLine,
  ArrowRight,
  MoreHorizontal,
  ChevronRight,
  Gift,
  ChevronDown,
  ArrowDownUp,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtBalance, fmtAmount, fmtShortTime } from "@/lib/redotpay/format";
import { AvatarLion, AvatarBear, UsdtBadge, AedBadge, statusColor } from "../brand";
import { TxIcon } from "../ui/TxIcon";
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
    <div className="rdp-fade-up flex flex-col gap-7 px-4 pb-40 pt-3">
      {/* ---------- Header: avatar | Invite + bell ---------- */}
      <header className="flex items-center justify-between">
        <button
          aria-label="Profile"
          onClick={() => showToast("Profile")}
          className="active:opacity-70"
        >
          <AvatarLion size={44} />
        </button>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => showToast("Invite friends, earn rewards")}
            className="rdp-chip flex h-9 items-center gap-1.5 px-3.5 active:opacity-70"
          >
            <span className="text-[13px] font-semibold text-white">Invite</span>
            <Gift className="h-4 w-4 text-white" strokeWidth={2} />
          </button>
          <button
            aria-label="Notifications"
            onClick={() => openScreen("notifications")}
            className="rdp-circle flex h-9 w-9 items-center justify-center active:opacity-70"
          >
            <Bell className="h-[18px] w-[18px] text-white" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {/* ---------- Balance block (left-aligned, Deposit pill on right) ---------- */}
      <section className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <button
            onClick={toggleHideBalance}
            className="flex items-center gap-1.5 text-[#8E8E93] active:opacity-70"
            aria-label={hideBalance ? "Show balance" : "Hide balance"}
          >
            <span className="text-[14px] font-medium">Est. total value</span>
            {hideBalance ? (
              <EyeOff className="h-4 w-4" strokeWidth={1.8} />
            ) : (
              <Eye className="h-4 w-4" strokeWidth={1.8} />
            )}
          </button>
          <button
            onClick={() => showToast("Currency: AED")}
            className="mt-1 flex items-baseline gap-2 text-left active:opacity-70"
          >
            <span className="text-[52px] font-bold leading-none tracking-tight text-white">
              {hideBalance ? "••••••" : fmtBalance(profile.totalValue)}
            </span>
            <span className="flex items-center gap-0.5 text-[19px] font-semibold text-[#8E8E93]">
              {profile.currency}
              <ChevronDown className="h-4 w-4" strokeWidth={2} />
            </span>
          </button>
        </div>
        <button
          onClick={() => openScreen("deposit")}
          className="rdp-chip mb-1.5 flex h-[42px] shrink-0 items-center px-6 text-[15px] font-semibold text-white active:opacity-70"
        >
          Deposit
        </button>
      </section>

      {/* ---------- Action circles: Scan / Receive / Send / More ---------- */}
      <section className="flex items-start justify-between px-3">
        <ActionCircle
          label="Scan"
          red
          onClick={() => openScreen("scan")}
          icon={<ScanLine className="h-7 w-7 text-white" strokeWidth={1.9} />}
        />
        <ActionCircle
          label="Receive"
          onClick={() => openScreen("receive")}
          icon={<QrCode className="h-7 w-7 text-white" strokeWidth={1.8} />}
        />
        <ActionCircle
          label="Send"
          onClick={() => openScreen("send")}
          icon={<ArrowRight className="h-7 w-7 text-white" strokeWidth={2} />}
        />
        <ActionCircle
          label="More"
          onClick={() => openScreen("more")}
          icon={<MoreHorizontal className="h-7 w-7 text-white" strokeWidth={1.8} />}
        />
      </section>

      {/* ---------- Promo carousel (full-width cards) ---------- */}
      <section>
        <div className="rdp-scroll-x hide-scrollbar -mx-4 gap-3 px-4">
          {/* Card 1 — $20 ticket */}
          <div className="rdp-promo-gradient relative flex h-[150px] w-full shrink-0 items-center justify-between overflow-hidden rounded-3xl pl-5 pr-4">
            <div className="z-10 max-w-[58%]">
              <p className="whitespace-nowrap text-[14px] font-medium text-white/85">
                Send crypto, receive cash
              </p>
              <p className="mt-1 whitespace-nowrap text-[19px] font-bold leading-snug text-white">
                0 fees on your first transfer
              </p>
            </div>
            {/* $20 ticket illustration */}
            <img
              src="/brand/ticket-20.png"
              alt="$20 ticket"
              className="relative z-10 h-[110px] w-auto -rotate-6 select-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
              draggable={false}
            />
          </div>
        </div>
        {/* Dots */}
        <div className="mt-3 flex justify-center gap-1.5">
          <span className="h-1.5 w-4 rounded-full bg-white" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        </div>
      </section>

      {/* ---------- Recent recipients ---------- */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="rdp-h2">Recent recipients</h2>
          <button
            onClick={() => useRdp.getState().setTab("recipients")}
            className="flex items-center text-[#8E8E93] active:opacity-70"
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
              <span className="text-[12.5px] font-medium text-white">{r.name}</span>
            </button>
          ))}
          <button
            onClick={() => showToast("Add recipient")}
            className="flex flex-col items-center gap-1.5 active:opacity-70"
            aria-label="Add recipient"
          >
            <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full border-2 border-dashed border-[#48484A]">
              <span className="text-[26px] font-light text-[#8E8E93]">+</span>
            </span>
            <span className="text-[12.5px] font-medium text-[#8E8E93]">Add</span>
          </button>
        </div>
      </section>

      {/* ---------- Recent transactions ---------- */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="rdp-h2">Recent transactions</h2>
          <button
            onClick={() => openScreen("transactions")}
            className="flex items-center text-[#8E8E93] active:opacity-70"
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
            className="flex items-center text-[#8E8E93] active:opacity-70"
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
      className="flex w-full items-center gap-3 border-b border-white/[0.06] py-3.5 text-left last:border-b-0 active:opacity-70"
    >
      <TxIcon icon={tx.icon} size={44} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold text-white">
          {tx.merchant}
        </p>
        {tx.cardLast4 && (
          <p className="mt-0.5 text-[12.5px] text-[#8E8E93]">·· {tx.cardLast4}</p>
        )}
        <p className="mt-0.5 text-[12.5px] text-[#8E8E93]">
          {tx.timestamp.slice(0, 10)} {fmtShortTime(tx.timestamp).slice(0, 5)}
        </p>
      </div>
      <div className="text-right">
        <p
          className={cn(
            "text-[15px] font-semibold",
            tx.amount < 0 ? "text-white" : "text-[#34C759]"
          )}
        >
          {fmtAmount(tx.amount)} {tx.currency}
        </p>
        <p className={cn("mt-0.5 text-[12px] font-medium", statusColor(tx.status))}>
          {tx.status}
        </p>
      </div>
    </button>
  );
}

/* ---------- Swap widget (USDT → AED) ---------- */
export function SwapWidget() {
  const data = useRdp((s) => s.data);
  const showToast = useRdp((s) => s.showToast);
  const [notional, setNotional] = useState(data ? String(data.rates.swapNotional) : "100000");

  if (!data) return null;
  const { rates } = data;
  const num = parseFloat(notional.replace(/,/g, "")) || 0;
  const receive = Math.max(
    0,
    Math.round((num - rates.swapFeeUsdt) * rates.usdtAed * 100) / 100
  );

  return (
    <div className="flex flex-col gap-3">
      {/* Sell row: USDT */}
      <div className="flex items-center justify-between rounded-2xl bg-[#2A2A2C] px-4 py-3.5">
        <button
          className="flex items-center gap-2.5 active:opacity-70"
          onClick={() => showToast("Select token")}
          aria-label="Sell token"
        >
          <UsdtBadge size={34} />
          <span className="text-[16px] font-semibold text-white">USDT</span>
          <ChevronDown className="h-4 w-4 text-[#8E8E93]" strokeWidth={2} />
        </button>
        <input
          value={notional}
          onChange={(e) => setNotional(e.target.value.replace(/[^0-9.]/g, ""))}
          inputMode="decimal"
          placeholder="0"
          aria-label="Amount to send"
          className="w-[45%] bg-transparent text-right text-[18px] font-semibold text-white outline-none placeholder:text-[#48484A]"
        />
      </div>

      {/* Swap divider */}
      <div className="relative flex justify-center">
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/[0.06]" />
        <button
          aria-label="Swap direction"
          onClick={() => showToast("Direction swapped")}
          className="rdp-circle relative z-10 flex h-10 w-10 items-center justify-center border-4 border-black active:opacity-70"
        >
          <ArrowDownUp className="h-4 w-4 text-white" strokeWidth={2} />
        </button>
      </div>

      {/* Buy row: AED */}
      <div className="flex items-center justify-between rounded-2xl bg-[#2A2A2C] px-4 py-3.5">
        <button
          className="flex items-center gap-2.5 active:opacity-70"
          onClick={() => showToast("Select token")}
          aria-label="Receive token"
        >
          <AedBadge size={34} />
          <span className="text-[16px] font-semibold text-white">AED</span>
          <ChevronDown className="h-4 w-4 text-[#8E8E93]" strokeWidth={2} />
        </button>
        <p className="text-right text-[18px] font-semibold text-white/45">
          {receive.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>

      {/* Rate info */}
      <div className="flex items-center justify-between rounded-2xl bg-[#2A2A2C] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-[#8E8E93]">
            1 USDT = {rates.usdtAed} AED
          </span>
        </div>
        <span className="text-[13px] font-medium text-[#8E8E93]">
          Includes fees: {rates.swapFeeUsdt} USDT
        </span>
      </div>

      {/* CTA */}
      <button
        onClick={() => showToast("Transfer submitted", "success")}
        disabled={num <= 0}
        className="rdp-btn-white h-[52px] w-full text-[16px] disabled:opacity-40"
      >
        Send now
      </button>
    </div>
  );
}

/* ---------- Action circle (Scan red / others dark) ---------- */
function ActionCircle({
  label,
  icon,
  onClick,
  red,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  red?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-[64px] flex-col items-center gap-2 active:opacity-70"
      aria-label={label}
    >
      <span
        className={cn(
          "flex h-[62px] w-[62px] items-center justify-center rounded-full",
          red ? "rdp-btn-red" : "bg-[#1C1C1E]"
        )}
      >
        {icon}
      </span>
      <span className="text-[12.5px] font-medium text-white">{label}</span>
    </button>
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
      <span className="text-[15px] font-semibold text-white">{title}</span>
      <span className="text-[12.5px] text-[#8E8E93]">{sub}</span>
    </button>
  );
}

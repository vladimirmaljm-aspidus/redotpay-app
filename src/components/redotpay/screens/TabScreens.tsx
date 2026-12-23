"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  ChevronRight,
  Minus,
  Eye,
  EyeOff,
  TrendingUp,
  CreditCard,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { AvatarBear, UsdtBadge } from "../brand";
import { fmtBalance } from "@/lib/redotpay/format";
import { cn } from "@/lib/utils";

/* ============================================================
   Recipients tab
   ============================================================ */
export function RecipientsScreen() {
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const showToast = useRdp((s) => s.showToast);

  if (!data) return null;

  return (
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-44 pt-safe">
      <div className="flex items-center justify-between">
        <h1 className="text-[28px] font-bold tracking-tight text-[var(--rdp-text)]">
          Recipients
        </h1>
        <button
          aria-label="Add recipient"
          onClick={() => showToast("Add recipient")}
          className="rdp-circle flex h-9 w-9 items-center justify-center"
        >
          <Plus className="h-5 w-5 text-[var(--rdp-text)]" strokeWidth={2} />
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2.5 rounded-full bg-[var(--rdp-surface)] px-4 py-3">
        <Search className="h-[17px] w-[17px] text-[var(--rdp-text-2)]" strokeWidth={2} />
        <input
          placeholder="Search recipients"
          className="flex-1 bg-transparent text-[14px] text-[var(--rdp-text)] outline-none placeholder:text-[var(--rdp-text-3)]"
        />
      </div>

      {/* List */}
      <div className="rdp-card px-4">
        {data.recipients.map((r) => (
          <button
            key={r.id}
            onClick={() => openScreen("send")}
            className="flex w-full items-center gap-3.5 border-b border-[var(--rdp-border)] py-4 text-left last:border-b-0 active:opacity-70"
          >
            <AvatarBear size={48} />
            <div className="flex-1">
              <p className="text-[15px] font-semibold text-[var(--rdp-text)]">{r.name}</p>
              <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">
                Recent recipient · USDT
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-[var(--rdp-text-3)]" strokeWidth={2} />
          </button>
        ))}
        <button
          onClick={() => showToast("Add recipient")}
          className="flex w-full items-center gap-3.5 py-4 text-left active:opacity-70"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-[var(--rdp-text-3)]">
            <Plus className="h-5 w-5 text-[var(--rdp-text-2)]" strokeWidth={2} />
          </span>
          <span className="text-[15px] font-semibold text-[var(--rdp-text)]">
            Add recipient
          </span>
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   Assets tab — official v4 layout: balance + Deposit/Withdraw
   pills + Discover more cards + Crypto/Fiat tabs + asset rows.
   ============================================================ */
export function AssetsScreen() {
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const showToast = useRdp((s) => s.showToast);
  const hideBalance = useRdp((s) => s.hideBalance);
  const toggleHideBalance = useRdp((s) => s.toggleHideBalance);
  const [tab, setTab] = useState<"Crypto" | "Fiat">("Crypto");
  const [hideZero, setHideZero] = useState(false);

  if (!data) return null;

  const assets = [
    {
      badge: <UsdtBadge size={40} />,
      symbol: "USDT",
      name: "TetherUS",
      amount: 91.83,
      valueAed: 336.51,
      change: "+0.12%",
    },
  ];

  return (
    <div className="rdp-fade-up flex flex-col gap-6 px-4 pb-44 pt-safe">
      {/* ---------- Balance + eye toggle ---------- */}
      <section>
        <button
          onClick={toggleHideBalance}
          className="flex items-center gap-1.5 text-[var(--rdp-text-2)] active:opacity-70"
          aria-label={hideBalance ? "Show balance" : "Hide balance"}
        >
          <span className="text-[14px] font-medium">Est. total value</span>
          {hideBalance ? (
            <EyeOff className="h-4 w-4" strokeWidth={1.8} />
          ) : (
            <Eye className="h-4 w-4" strokeWidth={1.8} />
          )}
        </button>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="text-[40px] font-bold leading-none tracking-tight text-[var(--rdp-text)]">
            {hideBalance ? "••••••" : fmtBalance(336.51)}
          </span>
          <span className="text-[17px] font-semibold text-[var(--rdp-text-2)]">AED</span>
        </p>
      </section>

      {/* ---------- Deposit / Withdraw pills ---------- */}
      <section className="flex gap-3">
        <button
          onClick={() => openScreen("deposit")}
          className="rdp-btn-primary flex h-[46px] flex-1 items-center justify-center gap-1.5 text-[15px]"
        >
          <Plus className="h-[17px] w-[17px]" strokeWidth={2.4} />
          Deposit
        </button>
        <button
          onClick={() => showToast("Withdraw")}
          className="flex h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--rdp-surface)] text-[15px] font-semibold text-[var(--rdp-text)] active:opacity-70"
        >
          <Minus className="h-[17px] w-[17px]" strokeWidth={2.4} />
          Withdraw
        </button>
      </section>

      {/* ---------- Discover more (horizontal cards) ---------- */}
      <section>
        <h2 className="rdp-h2">Discover more</h2>
        <div className="rdp-scroll-x hide-scrollbar -mx-4 mt-3 gap-3 px-4">
          <button
            onClick={() => showToast("Earn — grow your stablecoins")}
            className="rdp-discover-card flex h-[118px] w-[248px] shrink-0 flex-col justify-between rounded-3xl p-4 text-left active:opacity-70"
          >
            <div>
              <p className="text-[12.5px] font-medium text-[var(--rdp-text-2)]">Earn</p>
              <p className="mt-0.5 text-[15.5px] font-semibold leading-snug text-[var(--rdp-text)]">
                Grow your stablecoins
              </p>
            </div>
            <span className="flex h-8 w-max items-center gap-1.5 rounded-full bg-[#34C759]/[0.14] px-3 text-[12.5px] font-semibold text-[var(--rdp-green)]">
              <TrendingUp className="h-3.5 w-3.5" strokeWidth={2.2} />
              Up to 4.11% APY
            </span>
          </button>
          <button
            onClick={() => showToast("Credit")}
            className="rdp-discover-card flex h-[118px] w-[248px] shrink-0 flex-col justify-between rounded-3xl p-4 text-left active:opacity-70"
          >
            <div>
              <p className="text-[12.5px] font-medium text-[var(--rdp-text-2)]">Credit</p>
              <p className="mt-0.5 text-[15.5px] font-semibold leading-snug text-[var(--rdp-text)]">
                Available: 5,080.74 USD
              </p>
            </div>
            <span className="flex h-8 w-max items-center gap-1.5 rounded-full bg-[var(--rdp-surface)] px-3 text-[12.5px] font-semibold text-[var(--rdp-text)]">
              <CreditCard className="h-3.5 w-3.5" strokeWidth={2} />
              Virtual credit line
            </span>
          </button>
        </div>
      </section>

      {/* ---------- Crypto / Fiat tabs + hide-zero toggle ---------- */}
      <section className="flex items-center justify-between">
        <div className="flex items-center gap-5">
          {(["Crypto", "Fiat"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              aria-pressed={tab === t}
              className={cn(
                "relative pb-1.5 text-[15px] transition-colors",
                tab === t
                  ? "font-semibold text-[var(--rdp-text)]"
                  : "font-medium text-[var(--rdp-text-2)]"
              )}
            >
              {t}
              {tab === t && (
                <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[var(--rdp-text)]" />
              )}
            </button>
          ))}
        </div>
        <button
          onClick={() => setHideZero(!hideZero)}
          className="flex items-center gap-1.5 active:opacity-70"
          aria-label="Hide zero balance"
        >
          <span
            className={cn(
              "flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border transition-colors",
              hideZero
                ? "border-[#EB0028] bg-[#EB0028]"
                : "border-[var(--rdp-text-3)] bg-transparent"
            )}
          >
            {hideZero && (
              <svg viewBox="0 0 10 8" className="h-2.5 w-3 fill-none">
                <path
                  d="M1 4l2.5 2.5L9 1"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
          <span className="text-[12.5px] font-medium text-[var(--rdp-text-2)]">
            Hide zero balance
          </span>
        </button>
      </section>

      {/* ---------- Asset rows ---------- */}
      <section className="flex flex-col">
        {tab === "Crypto" ? (
          assets.map((a) => (
            <button
              key={a.symbol}
              onClick={() => showToast(`${a.name} details`)}
              className="flex w-full items-center gap-3.5 border-b border-[var(--rdp-border)] py-4 text-left last:border-b-0 active:opacity-70"
            >
              {a.badge}
              <div className="flex-1">
                <p className="text-[15.5px] font-semibold text-[var(--rdp-text)]">
                  {a.symbol}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">{a.name}</p>
              </div>
              <div className="text-right">
                <p className="text-[15.5px] font-semibold text-[var(--rdp-text)]">
                  {hideBalance
                    ? "••••"
                    : a.amount.toLocaleString("en-US", {
                        maximumFractionDigits: 4,
                      })}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">
                  {hideBalance ? "••••" : `≈ ${fmtBalance(a.valueAed)} AED`}
                </p>
              </div>
            </button>
          ))
        ) : (
          <p className="py-10 text-center text-[13.5px] text-[var(--rdp-text-2)]">
            No fiat balances yet
          </p>
        )}
      </section>
    </div>
  );
}

/* ============================================================
   Trade tab — simple market view
   ============================================================ */
export function TradeScreen() {
  const showToast = useRdp((s) => s.showToast);
  const data = useRdp((s) => s.data);
  if (!data) return null;
  const { rates } = data;

  const pairs = [
    { pair: "USDT / AED", price: rates.usdtAed.toString(), change: "+0.12%" },
    { pair: "BTC / USDT", price: "96,412.50", change: "-1.24%" },
    { pair: "ETH / USDT", price: "3,318.20", change: "+2.06%" },
    { pair: "SOL / USDT", price: "214.38", change: "+4.51%" },
  ];

  return (
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-44 pt-safe">
      <h1 className="text-[28px] font-bold tracking-tight text-[var(--rdp-text)]">Trade</h1>

      <div className="rdp-card divide-y divide-[var(--rdp-border)]">
        {pairs.map((p) => (
          <button
            key={p.pair}
            onClick={() => showToast(`${p.pair} trading`)}
            className="flex w-full items-center justify-between px-4 py-4 pr-5 text-left active:opacity-70"
          >
            <div>
              <p className="text-[15px] font-semibold text-[var(--rdp-text)]">{p.pair}</p>
              <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">RedotPay Markets</p>
            </div>
            <div className="text-right">
              <p className="text-[15px] font-semibold text-[var(--rdp-text)]">{p.price}</p>
              <p
                className={
                  p.change.startsWith("+")
                    ? "mt-0.5 text-[12.5px] font-medium text-[var(--rdp-green)]"
                    : "mt-0.5 text-[12.5px] font-medium text-[#EB0028]"
                }
              >
                {p.change}
              </p>
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={() => showToast("Trade coming soon")}
        className="rdp-btn-primary h-[50px] w-full text-[15px]"
      >
        Start trading
      </button>
    </div>
  );
}

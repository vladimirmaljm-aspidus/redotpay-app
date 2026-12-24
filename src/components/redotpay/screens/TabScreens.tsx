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
  BookOpen,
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
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-44 pt-3">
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
            className="flex w-full items-center gap-3.5 rdp-hairline-b py-4 text-left last:border-b-0 active:opacity-70"
          >
            <AvatarBear size={48} />
            <div className="flex-1">
              <p className="text-[15px] font-medium text-[var(--rdp-text)]">{r.name}</p>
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
          <span className="text-[15px] font-medium text-[var(--rdp-text)]">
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
    <div className="rdp-fade-up flex flex-col gap-6 px-4 pb-44 pt-3">
      {/* ---------- Balance + eye toggle ---------- */}
      <section>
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
            <span className="flex h-8 w-max items-center gap-1.5 rounded-full bg-[var(--rdp-green)]/[0.12] px-3 text-[12.5px] font-medium text-[var(--rdp-green)]">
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
              className="flex w-full items-center gap-3.5 rdp-hairline-b py-4 text-left last:border-b-0 active:opacity-70"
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
   Trade tab — the real app's trading screen: big title with
   search + wallet buttons, Est. total value, Perps/Predictions
   feature cards, Market chips (Crypto/Stocks/Commodities/
   Indices), market list (BTC/ETH/HYPE with "--" placeholders)
   and Hot predictions.
   ============================================================ */
export function TradeScreen() {
  const showToast = useRdp((s) => s.showToast);
  const data = useRdp((s) => s.data);
  const hideBalance = useRdp((s) => s.hideBalance);
  const toggleHideBalance = useRdp((s) => s.toggleHideBalance);
  const [chip, setChip] = useState<"Crypto" | "Stocks" | "Commodities" | "Indices">("Crypto");
  if (!data) return null;

  const chips = ["Crypto", "Stocks", "Commodities", "Indices"] as const;
  const markets = [
    {
      name: "BTC / USD",
      icon: (
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#F7931A]">
          <span className="text-[19px] font-bold text-white">₿</span>
        </span>
      ),
    },
    {
      name: "ETH / USD",
      icon: (
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#EDEDF0]">
          <svg viewBox="0 0 32 48" className="h-[19px] w-[13px]" aria-hidden="true">
            <polygon points="16,0 4,24 16,31 28,24" fill="#627EEA" />
            <polygon points="16,0 16,31 28,24" fill="#8FA2F5" />
            <polygon points="4,27 16,34 28,27 16,48" fill="#627EEA" />
            <polygon points="16,34 28,27 16,48" fill="#4559C8" />
          </svg>
        </span>
      ),
    },
    {
      name: "HYPE / USD",
      icon: (
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0F2E29]">
          <svg viewBox="0 0 40 40" className="h-[24px] w-[24px]" aria-hidden="true">
            <path d="M8 26 16 12l6 9 4-6 6 11z" fill="#97FCE4" />
          </svg>
        </span>
      ),
    },
  ];

  return (
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-40 pt-3">
      {/* ---------- Title + search/wallet buttons ---------- */}
      <header className="flex items-center justify-between">
        <h1 className="text-[28px] font-bold tracking-tight text-[var(--rdp-text)]">Trade</h1>
        <div className="flex items-center gap-2.5">
          <button
            aria-label="Search"
            onClick={() => showToast("Search markets")}
            className="rdp-chip-float flex h-9 w-9 items-center justify-center active:opacity-70"
          >
            <Search className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={2} />
          </button>
          <button
            aria-label="Wallet"
            onClick={() => openDeposit()}
            className="rdp-chip-float flex h-9 w-9 items-center justify-center active:opacity-70"
          >
            <CreditCard className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* ---------- Est. total value ---------- */}
      <section>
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
        <p className="mt-1 flex items-baseline gap-2">
          <span className="text-[32px] font-bold leading-none tracking-tight text-[var(--rdp-text)]">
            {hideBalance ? "••••••" : fmtBalance(336.51)}
          </span>
          <span className="text-[15px] font-semibold text-[var(--rdp-text-2)]">AED</span>
        </p>
      </section>

      {/* ---------- Perps / Predictions cards ---------- */}
      <section className="grid grid-cols-2 gap-3">
        <div className="flex h-[120px] flex-col justify-between rounded-3xl bg-[var(--rdp-widget-inset)] p-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[var(--rdp-surface)]">
              <TrendingUp className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={2} />
            </span>
            <span className="text-[15px] font-bold text-[var(--rdp-text)]">Perps</span>
          </div>
          <button
            onClick={() => showToast("Perps — retrying")}
            className="rdp-btn-primary h-[34px] w-max px-4 text-[13px]"
          >
            Retry
          </button>
        </div>
        <div className="flex h-[120px] flex-col justify-between rounded-3xl bg-[var(--rdp-widget-inset)] p-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[var(--rdp-surface)]">
              <span className="text-[16px] font-bold text-[var(--rdp-text)]">%</span>
            </span>
            <span className="text-[15px] font-bold text-[var(--rdp-text)]">Predictions</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="How it works"
              onClick={() => showToast("How predictions work")}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[var(--rdp-surface)] active:opacity-70"
            >
              <BookOpen className="h-[15px] w-[15px] text-[var(--rdp-text)]" strokeWidth={2} />
            </button>
            <button
              onClick={() => showToast("Add funds")}
              className="rdp-btn-primary h-[34px] flex-1 text-[13px]"
            >
              Add funds
            </button>
          </div>
        </div>
      </section>

      {/* ---------- Market ---------- */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] font-bold tracking-tight text-[var(--rdp-text)]">Market</h2>
          <button
            onClick={() => showToast("All markets")}
            aria-label="All markets"
            className="text-[var(--rdp-text-2)]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
        <div className="hide-scrollbar mt-3 flex gap-2.5 overflow-x-auto">
          {chips.map((c) => (
            <button
              key={c}
              onClick={() => setChip(c)}
              aria-pressed={chip === c}
              className={cn(
                "h-9 shrink-0 rounded-full px-4 text-[13.5px] font-medium transition-colors",
                chip === c
                  ? "rdp-chip-active"
                  : "bg-[var(--rdp-surface)] text-[var(--rdp-text)]"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        {/* market list card */}
        <div className="mt-3 rounded-3xl bg-[var(--rdp-widget-inset)] px-4">
          {markets.map((m) => (
            <button
              key={m.name}
              onClick={() => showToast(`${m.name} — loading market data`)}
              className="flex w-full items-center gap-3.5 py-4 text-left active:opacity-70"
            >
              {m.icon}
              <div className="min-w-0 flex-1">
                <p className="text-[15.5px] font-bold text-[var(--rdp-text)]">{m.name}</p>
                <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">--</p>
              </div>
              <div className="text-right">
                <p className="text-[14.5px] font-semibold text-[var(--rdp-text)]">--</p>
                <p className="mt-0.5 text-[12px] text-[var(--rdp-text-2)]">--</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- Hot predictions ---------- */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] font-bold tracking-tight text-[var(--rdp-text)]">
            Hot predictions
          </h2>
          <button
            onClick={() => showToast("All predictions")}
            aria-label="All predictions"
            className="text-[var(--rdp-text-2)]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
        <button
          onClick={() => showToast("Boxing — place a prediction")}
          className="mt-3 flex w-full items-center gap-3.5 rounded-3xl bg-[var(--rdp-widget-inset)] p-4 text-left active:opacity-70"
        >
          <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#F3DEE9]">
            <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="var(--rdp-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 11V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3M5 11h14v3a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5zM9 19v2M15 19v2" />
            </svg>
          </span>
          <div className="flex-1">
            <p className="text-[16px] font-bold text-[var(--rdp-text)]">Boxing</p>
            <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">
              Predict fight outcomes — live now
            </p>
          </div>
          <ChevronRight className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
        </button>
      </section>
    </div>
  );

  function openDeposit() {
    useRdp.getState().openScreen("deposit");
  }
}

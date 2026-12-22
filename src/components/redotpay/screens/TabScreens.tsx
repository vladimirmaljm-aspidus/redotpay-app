"use client";

import { Plus, Search, ChevronRight } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { AvatarBear, UsdtBadge } from "../brand";
import { fmtBalance } from "@/lib/redotpay/format";

/* ============================================================
   Recipients tab
   ============================================================ */
export function RecipientsScreen() {
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const showToast = useRdp((s) => s.showToast);

  if (!data) return null;

  return (
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-40 pt-4">
      <div className="flex items-center justify-between">
        <h1 className="text-[28px] font-bold tracking-tight text-white">
          Recipients
        </h1>
        <button
          aria-label="Add recipient"
          onClick={() => showToast("Add recipient")}
          className="rdp-circle flex h-9 w-9 items-center justify-center"
        >
          <Plus className="h-5 w-5 text-white" strokeWidth={2} />
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2.5 rounded-full bg-[#1C1C1E] px-4 py-3">
        <Search className="h-[17px] w-[17px] text-[#8E8E93]" strokeWidth={2} />
        <input
          placeholder="Search recipients"
          className="flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-[#48484A]"
        />
      </div>

      {/* List */}
      <div className="rdp-card px-4">
        {data.recipients.map((r) => (
          <button
            key={r.id}
            onClick={() => openScreen("send")}
            className="flex w-full items-center gap-3.5 border-b border-white/[0.06] py-4 text-left last:border-b-0 active:opacity-70"
          >
            <AvatarBear size={48} />
            <div className="flex-1">
              <p className="text-[15px] font-semibold text-white">{r.name}</p>
              <p className="mt-0.5 text-[12.5px] text-[#8E8E93]">
                Recent recipient · USDT
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-[#48484A]" strokeWidth={2} />
          </button>
        ))}
        <button
          onClick={() => showToast("Add recipient")}
          className="flex w-full items-center gap-3.5 py-4 text-left active:opacity-70"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-[#48484A]">
            <Plus className="h-5 w-5 text-[#8E8E93]" strokeWidth={2} />
          </span>
          <span className="text-[15px] font-semibold text-white">
            Add recipient
          </span>
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   Assets tab
   ============================================================ */
export function AssetsScreen() {
  const data = useRdp((s) => s.data);
  const showToast = useRdp((s) => s.showToast);

  if (!data) return null;

  const assets = [
    {
      badge: <UsdtBadge size={44} />,
      name: "Tether USD",
      symbol: "USDT",
      amount: 91.83,
      valueAed: 336.51,
      change: "+0.12%",
    },
  ];

  return (
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-40 pt-4">
      <h1 className="text-[28px] font-bold tracking-tight text-white">Assets</h1>

      {/* Total */}
      <section className="rdp-card px-4 py-5">
        <p className="text-[13px] text-[#8E8E93]">Est. total value</p>
        <p className="mt-1 text-[30px] font-bold tracking-tight text-white">
          {fmtBalance(336.51)} <span className="text-[15px] text-[#8E8E93]">AED</span>
        </p>
      </section>

      {/* Asset list */}
      {assets.map((a) => (
        <button
          key={a.symbol}
          onClick={() => showToast(`${a.name} details`)}
          className="flex w-full items-center gap-3.5 rounded-2xl bg-[#1C1C1E] p-4 text-left active:opacity-70"
        >
          {a.badge}
          <div className="flex-1">
            <p className="text-[15px] font-semibold text-white">{a.name}</p>
            <p className="mt-0.5 text-[12.5px] text-[#8E8E93]">
              {a.amount.toLocaleString("en-US", { maximumFractionDigits: 4 })} {a.symbol}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[15px] font-semibold text-white">
              {fmtBalance(a.valueAed)} AED
            </p>
            <p className="mt-0.5 text-[12.5px] font-medium text-[#34C759]">
              {a.change}
            </p>
          </div>
        </button>
      ))}

      <button
        onClick={() => showToast("Deposit")}
        className="rdp-btn-white h-[50px] w-full text-[15px]"
      >
        Deposit
      </button>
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
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-40 pt-4">
      <h1 className="text-[28px] font-bold tracking-tight text-white">Trade</h1>

      <div className="rdp-card divide-y divide-white/[0.06]">
        {pairs.map((p) => (
          <button
            key={p.pair}
            onClick={() => showToast(`${p.pair} trading`)}
            className="flex w-full items-center justify-between px-4 py-4 text-left active:opacity-70"
          >
            <div>
              <p className="text-[15px] font-semibold text-white">{p.pair}</p>
              <p className="mt-0.5 text-[12.5px] text-[#8E8E93]">RedotPay Markets</p>
            </div>
            <div className="text-right">
              <p className="text-[15px] font-semibold text-white">{p.price}</p>
              <p
                className={
                  p.change.startsWith("+")
                    ? "mt-0.5 text-[12.5px] font-medium text-[#34C759]"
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
        className="rdp-btn-white h-[50px] w-full text-[15px]"
      >
        Start trading
      </button>
    </div>
  );
}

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
  ArrowRight,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { AvatarBear, UsdtBadge } from "../brand";
import { fmtBalance } from "@/lib/redotpay/format";
import { TokenLogo, UsdBadge, EurBadge } from "../ui/TokenLogos";
import { ScreenHeader } from "../ScreenHeader";
import { cn } from "@/lib/utils";
import type { AssetToken, FiatAsset } from "@/lib/redotpay/types";

/* ============================================================
   Recipients tab
   ============================================================ */
export function RecipientsScreen() {
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const localRecipients = useRdp((s) => s.localRecipients);
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState("");
  const addLocalRecipient = useRdp((s) => s.addLocalRecipient);
  const showToast = useRdp((s) => s.showToast);

  if (!data) return null;
  const all = [...data.recipients, ...localRecipients];

  return (
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-44 pt-3">
      <div className="flex items-center justify-between">
        <h1 className="text-[28px] font-bold tracking-tight text-[var(--rdp-text)]">
          Recipients
        </h1>
        <button
          aria-label="Add recipient"
          onClick={() => setShowAdd(true)}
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
        {all.map((r) => (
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
          onClick={() => setShowAdd(true)}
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

      {/* Add recipient sheet */}
      {showAdd && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center">
          <button
            aria-label="Close"
            onClick={() => setShowAdd(false)}
            className="rdp-sheet-fade absolute inset-0 bg-black/55 backdrop-blur-[2px]"
          />
          <div
            className="rdp-page rdp-sheet-up relative w-full max-w-[430px] rounded-t-[26px] px-5 pb-8 pt-2.5"
            style={{ boxShadow: "0 -8px 40px rgba(0,0,0,0.35)" }}
          >
            <div className="mx-auto mb-1.5 h-[4.5px] w-[40px] rounded-full bg-[var(--rdp-text-3)]" />
            <h2 className="pb-3 pt-1.5 text-[17px] font-bold text-[var(--rdp-text)]">
              Add recipient
            </h2>
            <label className="block pb-1.5 text-[13px] text-[var(--rdp-text-2)]">
              Name
            </label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Recipient name"
              className="w-full rounded-2xl bg-[var(--rdp-surface)] px-4 py-3.5 text-[15px] text-[var(--rdp-text)] outline-none placeholder:text-[var(--rdp-text-3)]"
            />
            <label className="block pb-1.5 pt-4 text-[13px] text-[var(--rdp-text-2)]">
              USDT address (TRC20)
            </label>
            <input
              placeholder="T…"
              className="w-full rounded-2xl bg-[var(--rdp-surface)] px-4 py-3.5 text-[15px] text-[var(--rdp-text)] outline-none placeholder:text-[var(--rdp-text-3)]"
            />
            <button
              onClick={() => {
                if (!name.trim()) return;
                addLocalRecipient(name.trim());
                showToast(`${name.trim()} added`, "success");
                setName("");
                setShowAdd(false);
              }}
              className="rdp-btn-primary mt-5 h-[50px] w-full text-[15px]"
            >
              Add
            </button>
            <p className="pt-3 text-center text-[11.5px] text-[var(--rdp-text-3)]">
              Saved for this session, like a draft contact.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   Assets tab — official v4 layout: balance + Deposit/Withdraw
   pills + Discover more cards + Crypto/Fiat tabs + asset rows.
   Every supported token is listed even with a zero balance.
   ============================================================ */
export function AssetsScreen() {
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const openAsset = useRdp((s) => s.openAsset);
  const hideBalance = useRdp((s) => s.hideBalance);
  const toggleHideBalance = useRdp((s) => s.toggleHideBalance);
  const [tab, setTab] = useState<"Crypto" | "Fiat">("Crypto");
  const [hideZero, setHideZero] = useState(false);

  if (!data) return null;

  const usdtAed = data.rates.usdtAed;
  const crypto = data.assets.filter((a) => !(hideZero && a.balance === 0));
  const fiat = data.fiatAssets.filter((a) => !(hideZero && a.balance === 0));

  /* Raw market value of the balances… */
  const rawTotal = data.assets.reduce(
    (sum, a) => sum + a.balance * a.priceUsdt * usdtAed,
    0
  );
  /* …scaled so the Assets total matches the Home total exactly
     (336.51 AED — the reference app's number). */
  const scale = rawTotal > 0 ? data.profile.totalValue / rawTotal : 1;
  const totalAed = data.profile.totalValue;

  return (
    <div className="rdp-fade-up flex flex-col gap-6 px-4 pb-44 pt-3">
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
            {hideBalance ? "••••••" : fmtBalance(totalAed)}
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
          onClick={() => openScreen("send")}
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
            onClick={() => openScreen("under-review")}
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
            onClick={() => openScreen("under-review")}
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
        {tab === "Crypto" && (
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
        )}
      </section>

      {/* ---------- Asset rows ---------- */}
      <section className="flex flex-col">
        {tab === "Crypto"
          ? crypto.map((a) => (
              <AssetRow
                key={a.symbol}
                asset={a}
                hideBalance={hideBalance}
                scale={scale}
                onClick={() => openAsset(a)}
              />
            ))
          : fiat.map((f) => (
              <FiatRow key={f.symbol} asset={f} hideBalance={hideBalance} />
            ))}
        {((tab === "Crypto" && crypto.length === 0) ||
          (tab === "Fiat" && fiat.length === 0)) && (
          <p className="py-10 text-center text-[13.5px] text-[var(--rdp-text-2)]">
            Zero balances are hidden
          </p>
        )}
      </section>
    </div>
  );
}

/* ---------- Crypto asset row (same metrics as the real app:
   logo | symbol + name | amount + ≈ AED value) ---------- */
function AssetRow({
  asset,
  hideBalance,
  scale,
  onClick,
}: {
  asset: AssetToken;
  hideBalance: boolean;
  scale: number;
  onClick: () => void;
}) {
  const usdtAed = useRdp((s) => s.data?.rates.usdtAed) ?? 3.6625;
  const valueAed = asset.balance * asset.priceUsdt * usdtAed * scale;
  const up = asset.change24h.startsWith("+");

  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3.5 border-b border-[var(--rdp-border)] py-4 text-left last:border-b-0 active:opacity-70"
    >
      {asset.symbol === "USDT" ? (
        <UsdtBadge size={40} />
      ) : (
        <TokenLogo symbol={asset.symbol} size={40} />
      )}
      <div className="flex-1">
        <p className="text-[15.5px] font-semibold text-[var(--rdp-text)]">
          {asset.symbol}
        </p>
        <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">{asset.name}</p>
      </div>
      <div className="text-right">
        <p className="text-[15.5px] font-semibold text-[var(--rdp-text)]">
          {hideBalance
            ? "••••"
            : asset.balance.toLocaleString("en-US", {
                maximumFractionDigits: 4,
              })}
        </p>
        <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">
          {hideBalance
            ? "••••"
            : `≈ ${valueAed.toLocaleString("en-US", {
                maximumFractionDigits: 2,
              })} AED · ${asset.change24h}`}
        </p>
      </div>
    </button>
  );
}

/* ---------- Fiat asset row ---------- */
function FiatRow({ asset, hideBalance }: { asset: FiatAsset; hideBalance: boolean }) {
  return (
    <div className="flex w-full items-center gap-3.5 border-b border-[var(--rdp-border)] py-4 last:border-b-0">
      {asset.symbol === "AED" ? (
        <AedBadgeInline />
      ) : asset.symbol === "EUR" ? (
        <EurBadge size={40} />
      ) : (
        <UsdBadge size={40} />
      )}
      <div className="flex-1">
        <p className="text-[15.5px] font-semibold text-[var(--rdp-text)]">
          {asset.symbol}
        </p>
        <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">{asset.name}</p>
      </div>
      <div className="text-right">
        <p className="text-[15.5px] font-semibold text-[var(--rdp-text)]">
          {hideBalance ? "••••" : asset.balance.toFixed(2)}
        </p>
        <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">
          {hideBalance ? "••••" : "Fiat balance"}
        </p>
      </div>
    </div>
  );
}

function AedBadgeInline() {
  return (
    <span
      className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full"
      aria-label="AED"
    >
      <span
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, #C8102E 0%, #C8102E 25%, transparent 25%), linear-gradient(to bottom, #007A3D 0%, #007A3D 33.3%, #FFFFFF 33.3%, #FFFFFF 66.6%, #000000 66.6%, #000000 100%)",
        }}
      />
    </span>
  );
}

/* ============================================================
   Asset detail — opened by tapping an asset row. Shows balance,
   value, price + 24h change, and working Send/Receive/Trade.
   ============================================================ */
export function AssetDetailScreen() {
  const asset = useRdp((s) => s.activeAsset);
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const setTab = useRdp((s) => s.setTab);
  const showToast = useRdp((s) => s.showToast);

  if (!asset || !data) return null;
  const usdtAed = data.rates.usdtAed;
  /* Same reconciliation as the Assets tab — keeps 336.51 AED. */
  const rawTotal = data.assets.reduce(
    (sum, a) => sum + a.balance * a.priceUsdt * usdtAed,
    0
  );
  const scale = rawTotal > 0 ? data.profile.totalValue / rawTotal : 1;
  const valueAed = asset.balance * asset.priceUsdt * usdtAed * scale;
  const up = asset.change24h.startsWith("+");

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title={asset.symbol} />

      <div className="flex-1 px-4 pb-32">
        {/* Balance hero */}
        <section className="flex flex-col items-center gap-2 pb-7 pt-5">
          {asset.symbol === "USDT" ? (
            <UsdtBadge size={56} />
          ) : (
            <TokenLogo symbol={asset.symbol} size={56} />
          )}
          <p className="mt-1 text-[30px] font-bold tracking-tight text-[var(--rdp-text)]">
            {asset.balance.toLocaleString("en-US", { maximumFractionDigits: 4 })}
            <span className="ml-1.5 text-[16px] font-semibold text-[var(--rdp-text-2)]">
              {asset.symbol}
            </span>
          </p>
          <p className="text-[14px] text-[var(--rdp-text-2)]">
            ≈ {valueAed.toLocaleString("en-US", { maximumFractionDigits: 2 })} AED
          </p>
          <span
            className={cn(
              "mt-1 rounded-full px-3 py-1 text-[12.5px] font-semibold",
              up ? "bg-[#009393]/[0.14] text-[#009393]" : "bg-[#EB0028]/[0.12] text-[#EB0028]"
            )}
          >
            {up ? "▲" : "▼"} {asset.change24h.replace(/[+-]/, "")} · 24h
          </span>
        </section>

        {/* Actions */}
        <section className="flex gap-3">
          <button
            onClick={() => openScreen("send")}
            className="rdp-btn-primary flex h-[46px] flex-1 items-center justify-center gap-1.5 text-[15px]"
          >
            <ArrowRight className="h-[17px] w-[17px]" strokeWidth={2.2} />
            Send
          </button>
          <button
            onClick={() => openScreen("receive")}
            className="flex h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--rdp-surface)] text-[15px] font-semibold text-[var(--rdp-text)] active:opacity-70"
          >
            Receive
          </button>
          <button
            onClick={() => setTab("trade")}
            className="flex h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--rdp-surface)] text-[15px] font-semibold text-[var(--rdp-text)] active:opacity-70"
          >
            Trade
          </button>
        </section>

        {/* Info rows */}
        <section className="mt-7">
          <h2 className="pb-1 text-[17px] font-semibold text-[var(--rdp-text)]">
            About {asset.name}
          </h2>
          <InfoRow label="Network" value={asset.network} />
          <InfoRow
            label="Price"
            value={`1 ${asset.symbol} = ${asset.priceUsdt.toLocaleString("en-US", {
              maximumFractionDigits: 4,
            })} USDT`}
          />
          <InfoRow
            label="Value in AED"
            value={`${(asset.priceUsdt * usdtAed).toLocaleString("en-US", {
              maximumFractionDigits: 2,
            })} AED`}
          />
          <InfoRow label="24h change" value={asset.change24h} up={up} />
        </section>

        <button
          onClick={() => showToast(`${asset.symbol} — demo asset info`)}
          className="mt-7 w-full rounded-2xl bg-[var(--rdp-surface)] px-4 py-4 text-left text-[13.5px] text-[var(--rdp-text-2)] active:opacity-70"
        >
          Prices are demo values matching the Trade tab. Tap a token row on the
          Assets tab anytime — all supported tokens stay visible even at a zero
          balance, exactly like the real app.
        </button>
      </div>
    </div>
  );
}

function InfoRow({ label, value, up }: { label: string; value: string; up?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--rdp-border)] py-3.5 last:border-b-0">
      <span className="text-[14px] text-[var(--rdp-text-2)]">{label}</span>
      <span
        className={cn(
          "text-[14.5px] font-semibold",
          up === undefined
            ? "text-[var(--rdp-text)]"
            : up
              ? "text-[#009393]"
              : "text-[#EB0028]"
        )}
      >
        {value}
      </span>
    </div>
  );
}

/* ============================================================
   Trade tab — market view with pair detail sheet
   ============================================================ */
export function TradeScreen() {
  const data = useRdp((s) => s.data);
  const showToast = useRdp((s) => s.showToast);
  if (!data) return null;
  const { rates } = data;

  const pairs = [
    { pair: "USDT / AED", price: rates.usdtAed.toString(), change: "+0.12%" },
    { pair: "BTC / USDT", price: "96,412.50", change: "-1.24%" },
    { pair: "ETH / USDT", price: "3,318.20", change: "+2.06%" },
    { pair: "SOL / USDT", price: "214.38", change: "+4.51%" },
  ];

  return (
    <div className="rdp-fade-up flex flex-col gap-5 px-4 pb-44 pt-3">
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

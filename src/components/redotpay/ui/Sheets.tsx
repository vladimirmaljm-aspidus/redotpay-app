"use client";

import { useState } from "react";
import { Search, Check } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { cn } from "@/lib/utils";
import type { AssetToken, FiatCode } from "@/lib/redotpay/types";
import { UsdtBadge, AedBadge } from "../brand";
import {
  TokenLogo,
  UsdBadge,
  EurBadge,
  GbpBadge,
  SarBadge,
} from "./TokenLogos";

/* ============================================================
   BottomSheet — backdrop + slide-up rounded panel with a drag
   handle, matching the app's dark modal style.
   ============================================================ */
export function BottomSheet({
  open,
  onClose,
  title,
  children,
  maxHeight = "82%",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxHeight?: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center">
      {/* backdrop */}
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px] rdp-sheet-fade"
      />
      {/* panel */}
      <div
        className="rdp-page rdp-sheet-up relative w-full max-w-[430px] rounded-t-[26px] pb-8 pt-2.5"
        style={{ maxHeight, boxShadow: "0 -8px 40px rgba(0,0,0,0.35)" }}
      >
        <div className="mx-auto mb-1.5 h-[4.5px] w-[40px] rounded-full bg-[var(--rdp-text-3)]" />
        <div className="flex items-center justify-between px-5 pb-2 pt-1.5">
          <h2 className="text-[17px] font-bold text-[var(--rdp-text)]">{title}</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--rdp-surface)] active:opacity-70"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" stroke="var(--rdp-text)" strokeWidth="2.4" fill="none" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div
          className="overflow-y-auto overscroll-contain px-5"
          style={{ maxHeight: `calc(${maxHeight} - 90px)` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   TokenPickerSheet — "Select token" list with search, exactly
   like the real app: every token visible, balances on the right.
   ============================================================ */
export function TokenPickerSheet({
  open,
  onClose,
  onSelect,
  selected,
  title = "Select token",
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (symbol: string) => void;
  selected?: string;
  title?: string;
}) {
  const data = useRdp((s) => s.data);
  const [q, setQ] = useState("");
  const [mountedQ, setMountedQ] = useState("");

  // reset search each time the sheet re-opens (state adjusted during
  // render — the React-recommended pattern, no cascading effect)
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setQ("");
      setMountedQ("");
    }
  }

  if (!data) return null;

  const list = data.assets.filter(
    (a) =>
      !q ||
      a.symbol.toLowerCase().includes(q.toLowerCase()) ||
      a.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <BottomSheet open={open} onClose={onClose} title={title}>
      <div className="flex items-center gap-2.5 rounded-full bg-[var(--rdp-surface)] px-4 py-2.5">
        <Search className="h-[16px] w-[16px] text-[var(--rdp-text-2)]" strokeWidth={2} />
        <input
          autoFocus={open}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search token"
          className="flex-1 bg-transparent text-[14px] text-[var(--rdp-text)] outline-none placeholder:text-[var(--rdp-text-3)]"
        />
      </div>
      <div className="mt-2 pb-1">
        {list.map((a) => (
          <TokenRow
            key={a.symbol}
            asset={a}
            active={a.symbol === selected}
            onClick={() => {
              onSelect(a.symbol);
              onClose();
            }}
          />
        ))}
        {list.length === 0 && (
          <p className="py-8 text-center text-[13.5px] text-[var(--rdp-text-2)]">
            No tokens found
          </p>
        )}
      </div>
      <p className="pt-2 text-[11.5px] text-[var(--rdp-text-3)]">
        All tokens are shown even with a zero balance, like the real app.
      </p>
    </BottomSheet>
  );
}

function TokenRow({
  asset,
  active,
  onClick,
}: {
  asset: AssetToken;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3.5 border-b border-[var(--rdp-border)] py-3.5 text-left last:border-b-0 active:opacity-70"
    >
      {asset.symbol === "USDT" ? (
        <UsdtBadge size={40} />
      ) : (
        <TokenLogo symbol={asset.symbol} size={40} />
      )}
      <span className="flex-1">
        <span className="block text-[15.5px] font-semibold text-[var(--rdp-text)]">
          {asset.symbol}
        </span>
        <span className="mt-0.5 block text-[12.5px] text-[var(--rdp-text-2)]">
          {asset.name}
        </span>
      </span>
      <span className="text-right">
        <span className="block text-[15px] font-semibold text-[var(--rdp-text)]">
          {asset.balance.toLocaleString("en-US", { maximumFractionDigits: 4 })}
        </span>
        <span className="mt-0.5 block text-[12px] text-[var(--rdp-text-2)]">
          {asset.change24h.startsWith("+") ? "▲" : "▼"} {asset.change24h.replace(/[+-]/, "")}
        </span>
      </span>
      {active && (
        <Check className="h-[18px] w-[18px] shrink-0 text-[#009393]" strokeWidth={2.4} />
      )}
    </button>
  );
}

/* ============================================================
   CurrencyPickerSheet — cash-out fiat list with flag badges.
   ============================================================ */
const FIAT_META: Record<
  FiatCode,
  { name: string; badge: (p: { size?: number }) => React.ReactNode }
> = {
  AED: { name: "UAE Dirham", badge: AedBadge },
  USD: { name: "US Dollar", badge: UsdBadge },
  EUR: { name: "Euro", badge: EurBadge },
  GBP: { name: "British Pound", badge: GbpBadge },
  SAR: { name: "Saudi Riyal", badge: SarBadge },
};

export function CurrencyPickerSheet({
  open,
  onClose,
  onSelect,
  selected,
  title = "Select currency",
  codes,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (c: FiatCode) => void;
  selected?: FiatCode;
  title?: string;
  /** Restrict the list to these currencies (display-currency picker
   *  shows only the app's supported trio; cash-out keeps them all). */
  codes?: FiatCode[];
}) {
  const data = useRdp((s) => s.data);
  if (!data || !open) return null;
  const list = codes ?? (Object.keys(data.rates.fiatPerUsdt) as FiatCode[]);

  return (
    <BottomSheet open={open} onClose={onClose} title={title}>
      <div className="pb-1">
        {list.map((c) => {
          const Badge = FIAT_META[c].badge;
          const rate = data.rates.fiatPerUsdt[c];
          return (
            <button
              key={c}
              onClick={() => {
                onSelect(c);
                onClose();
              }}
              className="flex w-full items-center gap-3.5 border-b border-[var(--rdp-border)] py-3.5 text-left last:border-b-0 active:opacity-70"
            >
              <Badge size={40} />
              <span className="flex-1">
                <span className="block text-[15.5px] font-semibold text-[var(--rdp-text)]">
                  {c}
                </span>
                <span className="mt-0.5 block text-[12.5px] text-[var(--rdp-text-2)]">
                  {FIAT_META[c].name}
                </span>
              </span>
              <span className="text-[13px] text-[var(--rdp-text-2)]">
                1 USDT = {rate} {c}
              </span>
              {selected === c && (
                <Check className="h-[18px] w-[18px] shrink-0 text-[#009393]" strokeWidth={2.4} />
              )}
            </button>
          );
        })}
      </div>
    </BottomSheet>
  );
}

/* ============================================================
   ConfirmSendSheet — transfer summary before submitting, like
   the real app's confirmation step.
   ============================================================ */
export function ConfirmSendSheet({
  open,
  onClose,
  fromSymbol,
  fromAmount,
  toCode,
  toAmount,
  feeUsdt,
  onConfirmed,
}: {
  open: boolean;
  onClose: () => void;
  fromSymbol: string;
  fromAmount: number;
  toCode: string;
  toAmount: number;
  feeUsdt: number;
  onConfirmed: () => void;
}) {
  const data = useRdp((s) => s.data);
  const [done, setDone] = useState(false);

  // reset the success state each time the sheet re-opens
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setDone(false);
  }

  if (!data || !open) return null;

  const fmt = (n: number, d = 2) =>
    n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

  return (
    <BottomSheet open={open} onClose={onClose} title={done ? "Transfer submitted" : "Confirm transfer"}>
      {done ? (
        <div className="flex flex-col items-center gap-3 py-8">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#009393]/15">
            <Check className="h-8 w-8 text-[#009393]" strokeWidth={2.6} />
          </span>
          <p className="text-[15.5px] font-semibold text-[var(--rdp-text)]">
            {fmt(fromAmount)} {fromSymbol} sent
          </p>
          <p className="text-[13px] text-[var(--rdp-text-2)]">
            Recipient receives {fmt(toAmount)} {toCode}
          </p>
          <button
            onClick={onClose}
            className="rdp-btn-primary mt-3 h-[50px] w-full text-[15px]"
          >
            Done
          </button>
        </div>
      ) : (
        <div className="flex flex-col">
          <Row label="You send" value={`${fmt(fromAmount)} ${fromSymbol}`} />
          <Row label="Recipient gets" value={`${fmt(toAmount)} ${toCode}`} />
          <Row label="Fee" value={`${feeUsdt} ${fromSymbol}`} />
          <Row label="Exchange rate" value={`1 ${fromSymbol} = ${data.rates.usdtAed} AED`} />
          <Row label="Arrives" value="By this Wednesday" />
          <button
            onClick={() => {
              setDone(true);
              onConfirmed();
            }}
            className="rdp-btn-primary mt-5 h-[50px] w-full text-[15px]"
          >
            Confirm
          </button>
          <p className="pt-3 text-center text-[11.5px] text-[var(--rdp-text-3)]">
            Demo transfer — no real funds are moved.
          </p>
        </div>
      )}
    </BottomSheet>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--rdp-border)] py-3.5 last:border-b-0">
      <span className="text-[14px] text-[var(--rdp-text-2)]">{label}</span>
      <span className="text-[14.5px] font-semibold text-[var(--rdp-text)]">{value}</span>
    </div>
  );
}

/* Small helper for toggle switches (card settings / limits). */
export function Switch({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-[26px] w-[44px] shrink-0 rounded-full transition-colors",
        on ? "bg-[#009393]" : "bg-[var(--rdp-text-3)]"
      )}
    >
      <span
        className={cn(
          "absolute top-[2.5px] h-[21px] w-[21px] rounded-full bg-white shadow transition-all",
          on ? "left-[20px]" : "left-[2.5px]"
        )}
      />
    </button>
  );
}

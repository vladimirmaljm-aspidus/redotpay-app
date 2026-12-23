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
  Copy,
  Check,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount, fmtShortTime } from "@/lib/redotpay/format";
import { statusColor } from "../brand";
import { TxIcon } from "../ui/TxIcon";
import { AppleGlyph } from "../ui/AppleGlyph";
import { BottomSheet, Switch } from "../ui/Sheets";
import { cn } from "@/lib/utils";

export function CardsScreen() {
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const showToast = useRdp((s) => s.showToast);
  const cardRevealed = useRdp((s) => s.cardRevealed);
  const setCardRevealed = useRdp((s) => s.setCardRevealed);
  const cardFrozen = useRdp((s) => s.cardFrozen);
  const setCardFrozen = useRdp((s) => s.setCardFrozen);
  const cardColor = useRdp((s) => s.cardColor);
  const setCardColor = useRdp((s) => s.setCardColor);
  const cardLimits = useRdp((s) => s.cardLimits);
  const setCardLimits = useRdp((s) => s.setCardLimits);
  const cardToggles = useRdp((s) => s.cardToggles);
  const setCardToggles = useRdp((s) => s.setCardToggles);
  const copy = useRdp((s) => s.copy);
  const [proBanner, setProBanner] = useState(true);
  const [sheet, setSheet] = useState<null | "view" | "limit" | "settings" | "style" | "manage">(null);

  if (!data) return null;
  const { card, transactions } = data;

  const frozen = cardFrozen ?? card.frozen;
  const color = cardColor ?? card.color;

  const cardActions = [
    {
      label: "View",
      icon: Eye,
      onClick: () => setSheet("view"),
    },
    {
      label: frozen ? "Unfreeze" : "Freeze",
      icon: Snowflake,
      onClick: () => {
        setCardFrozen(!frozen);
        showToast(!frozen ? "Card frozen" : "Card unfrozen", "success");
      },
    },
    {
      label: "Limit",
      icon: SlidersHorizontal,
      onClick: () => setSheet("limit"),
    },
    {
      label: "Settings",
      icon: Settings,
      onClick: () => setSheet("settings"),
    },
  ];

  return (
    <div className="rdp-fade-up flex flex-col gap-6 px-4 pb-44 pt-3">
      {/* ---------- Header ---------- */}
      <header className="flex items-center justify-between">
        <h1 className="text-[28px] font-bold tracking-tight text-[var(--rdp-text)]">Cards</h1>
        <div className="flex items-center gap-2.5">
          <button
            aria-label="Card style"
            onClick={() => setSheet("style")}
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
            onClick={() => setSheet("manage")}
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

      {/* ---------- Card visual (flat periwinkle Visa, like the real app).
           When frozen the card greys out and shows a Frozen badge —
           exactly like the real app's freeze state. ---------- */}
      <section>
        <div
          className={cn(
            "relative aspect-[1.6/1] w-full overflow-hidden rounded-[24px] p-5 transition-all",
            frozen && "grayscale-[0.85] opacity-80"
          )}
          style={{ background: color }}
        >
          {/* Subtle diagonal sheen */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.10) 100%)",
            }}
          />

          {/* Frozen badge */}
          {frozen && (
            <span className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur">
              <Snowflake className="h-3.5 w-3.5" strokeWidth={2.2} />
              Frozen
            </span>
          )}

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
              <span className="flex h-[43px] w-[43px] items-center justify-center rounded-full bg-[var(--rdp-surface)]">
                <Icon className="h-[20px] w-[20px] text-[var(--rdp-text)]" strokeWidth={1.8} />
              </span>
              <span className="text-[13px] font-medium text-[var(--rdp-text)]">{label}</span>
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
          <p className="py-2 text-[13px] font-normal text-[var(--rdp-tx-sub)]">Tue, Dec 22</p>
          {transactions
            .filter((t) => t.cardLast4)
            .slice(0, 3)
            .map((tx) => (
              <button
                key={tx.id}
                onClick={() => openScreen("tx-detail", tx)}
                className="flex w-full items-center gap-[14px] py-[13px] text-left active:opacity-70"
              >
                <TxIcon icon={tx.icon} size={42} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold text-[var(--rdp-text)]">
                    {tx.merchant}
                  </p>
                  <p className="mt-[5px] text-[11.5px] font-normal text-[var(--rdp-tx-sub)]">
                    2026-12-22 {fmtShortTime(tx.timestamp)}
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
            ))}
        </div>
      </section>

      {/* ---------- View sheet: full card details, all copyable ---------- */}
      <BottomSheet open={sheet === "view"} onClose={() => setSheet(null)} title="Card details">
        <div className="rdp-card mb-4 flex flex-col gap-3 px-4 py-5">
          <DetailRow label="Card number" value="4859 4728 3311 7867" onCopy={() => copy("4859472833117867", "Card number")} />
          <DetailRow label="Expiry" value="09/29" onCopy={() => copy("09/29", "Expiry")} />
          <DetailRow label="CVV" value={cardRevealed ? "417" : "•••"} onCopy={() => cardRevealed && copy("417", "CVV")} />
          <DetailRow label="Cardholder" value="VLADIMIR MALJM" onCopy={() => copy("VLADIMIR MALJM", "Cardholder")} />
        </div>
        <button
          onClick={() => {
            setCardRevealed(!cardRevealed);
            setSheet(null);
            showToast(cardRevealed ? "Details hidden" : "Details revealed");
          }}
          className="rdp-btn-primary h-[50px] w-full text-[15px]"
        >
          {cardRevealed ? "Hide details" : "Reveal CVV"}
        </button>
        <p className="pt-3 text-center text-[11.5px] text-[var(--rdp-text-3)]">
          Demo values — the number stays masked on the card art.
        </p>
      </BottomSheet>

      {/* ---------- Limit sheet: real sliders ---------- */}
      <BottomSheet open={sheet === "limit"} onClose={() => setSheet(null)} title="Spending limits">
        <LimitSlider
          label="Per transaction"
          value={cardLimits.single}
          min={100}
          max={20000}
          step={100}
          onChange={(v) => setCardLimits({ ...cardLimits, single: v })}
        />
        <LimitSlider
          label="Daily limit"
          value={cardLimits.daily}
          min={500}
          max={50000}
          step={500}
          onChange={(v) => setCardLimits({ ...cardLimits, daily: v })}
        />
        <button
          onClick={() => {
            setSheet(null);
            showToast("Limits updated", "success");
          }}
          className="rdp-btn-primary mt-5 h-[50px] w-full text-[15px]"
        >
          Save limits
        </button>
      </BottomSheet>

      {/* ---------- Settings sheet: usage toggles ---------- */}
      <BottomSheet open={sheet === "settings"} onClose={() => setSheet(null)} title="Card settings">
        <ToggleRow
          label="Online payments"
          sub="E-commerce and in-app purchases"
          on={cardToggles.online}
          onChange={(v) => {
            setCardToggles({ ...cardToggles, online: v });
            showToast(v ? "Online payments on" : "Online payments off");
          }}
        />
        <ToggleRow
          label="Contactless"
          sub="Tap-to-pay at POS terminals"
          on={cardToggles.contactless}
          onChange={(v) => {
            setCardToggles({ ...cardToggles, contactless: v });
            showToast(v ? "Contactless on" : "Contactless off");
          }}
        />
        <ToggleRow
          label="ATM withdrawals"
          sub="Cash withdrawals worldwide"
          on={cardToggles.atm}
          onChange={(v) => {
            setCardToggles({ ...cardToggles, atm: v });
            showToast(v ? "ATM withdrawals on" : "ATM withdrawals off");
          }}
        />
        <div className="mt-5">
          <button
            onClick={() => {
              setCardFrozen(!frozen);
              setSheet(null);
              showToast(!frozen ? "Card frozen" : "Card unfrozen", "success");
            }}
            className="flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#EB0028]/[0.1] text-[15px] font-semibold text-[#EB0028] active:opacity-70"
          >
            <Snowflake className="h-4 w-4" strokeWidth={2.2} />
            {frozen ? "Unfreeze card" : "Freeze card"}
          </button>
        </div>
      </BottomSheet>

      {/* ---------- Style sheet: card color picker ---------- */}
      <BottomSheet open={sheet === "style"} onClose={() => setSheet(null)} title="Card style">
        <div className="grid grid-cols-2 gap-3 pb-2">
          {[
            { c: "#7688C8", n: "Periwinkle" },
            { c: "#2B2B33", n: "Obsidian" },
            { c: "#8A2C57", n: "Rosewood" },
            { c: "#1F4E5F", n: "Deep Teal" },
          ].map((s) => (
            <button
              key={s.n}
              onClick={() => {
                setCardColor(s.c);
                setSheet(null);
                showToast(`${s.n} card selected`, "success");
              }}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-2 p-3.5 text-left active:opacity-70",
                color === s.c ? "border-[var(--rdp-text)]" : "border-transparent"
              )}
            >
              <span
                className="flex h-12 w-[74px] shrink-0 items-center justify-center rounded-[10px] text-[10px] font-bold tracking-wider text-white"
                style={{ background: s.c }}
              >
                VISA
              </span>
              <span className="flex-1 text-[13.5px] font-semibold text-[var(--rdp-text)]">
                {s.n}
              </span>
              {color === s.c && (
                <Check className="h-4 w-4 text-[var(--rdp-text)]" strokeWidth={2.4} />
              )}
            </button>
          ))}
        </div>
        <p className="pb-2 text-[11.5px] text-[var(--rdp-text-3)]">
          Periwinkle is the original from your app.
        </p>
      </BottomSheet>

      {/* ---------- Manage sheet: card list ---------- */}
      <BottomSheet open={sheet === "manage"} onClose={() => setSheet(null)} title="Manage cards">
        <div className="flex items-center gap-3.5 border-b border-[var(--rdp-border)] py-4">
          <span
            className="flex h-12 w-[74px] shrink-0 items-end justify-start rounded-[10px] p-1.5 text-[9px] font-semibold text-white"
            style={{ background: color }}
          >
            •• 7867
          </span>
          <div className="flex-1">
            <p className="text-[15px] font-semibold text-[var(--rdp-text)]">
              RedotPay Virtual
            </p>
            <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">
              {frozen ? "Frozen" : "Active"} · Visa · AED
            </p>
          </div>
          <button
            onClick={() => {
              setCardFrozen(!frozen);
              setSheet(null);
              showToast(!frozen ? "Card frozen" : "Card unfrozen", "success");
            }}
            className="rounded-full bg-[var(--rdp-surface)] px-3.5 py-2 text-[12.5px] font-semibold text-[var(--rdp-text)] active:opacity-70"
          >
            {frozen ? "Unfreeze" : "Freeze"}
          </button>
        </div>
        <button
          onClick={() => {
            setSheet(null);
            openScreen("under-review");
          }}
          className="flex w-full items-center gap-3.5 py-4 text-left active:opacity-70"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-[var(--rdp-text-3)]">
            <Plus className="h-5 w-5 text-[var(--rdp-text-2)]" strokeWidth={2} />
          </span>
          <span className="text-[15px] font-semibold text-[var(--rdp-text)]">
            Add a new card
          </span>
        </button>
      </BottomSheet>
    </div>
  );
}

/* ---------- helpers ---------- */
function DetailRow({ label, value, onCopy }: { label: string; value: string; onCopy: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[13.5px] text-[var(--rdp-text-2)]">{label}</span>
      <button
        onClick={onCopy}
        className="flex items-center gap-2 active:opacity-70"
        aria-label={`Copy ${label}`}
      >
        <span className="text-[15px] font-semibold tracking-[0.08em] text-[var(--rdp-text)]">
          {value}
        </span>
        <Copy className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
      </button>
    </div>
  );
}

function LimitSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="py-3">
      <div className="flex items-center justify-between pb-2">
        <span className="text-[14px] text-[var(--rdp-text-2)]">{label}</span>
        <span className="text-[14.5px] font-semibold text-[var(--rdp-text)]">
          {value.toLocaleString("en-US")} AED
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--rdp-surface)] accent-[#EB0028]"
        aria-label={label}
      />
    </div>
  );
}

function ToggleRow({
  label,
  sub,
  on,
  onChange,
}: {
  label: string;
  sub: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--rdp-border)] py-4 last:border-b-0">
      <div>
        <p className="text-[15px] font-semibold text-[var(--rdp-text)]">{label}</p>
        <p className="mt-0.5 text-[12.5px] text-[var(--rdp-text-2)]">{sub}</p>
      </div>
      <Switch on={on} onChange={onChange} label={label} />
    </div>
  );
}

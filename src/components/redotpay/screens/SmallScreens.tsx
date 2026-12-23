"use client";

import {
  ScanLine,
  Send,
  MoreHorizontal,
  Smartphone,
  CreditCard,
  Repeat,
  Landmark,
  Gift,
  ShieldCheck,
  Headphones,
  Bell,
  FileText,
  CircleHelp,
  ChevronRight,
  ChevronDown,
  Copy,
  Plus,
  ChartLine,
  UserPlus,
  Check,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { ScreenHeader } from "../ScreenHeader";
import { SwapWidget } from "./HomeScreen";
import { useState } from "react";
import { UsdtBadge, AedBadge, AvatarBear, RdpLogo } from "../brand";
import { TokenLogo, UsdBadge, EurBadge, GbpBadge, SarBadge } from "../ui/TokenLogos";
import { TokenPickerSheet, CurrencyPickerSheet, ConfirmSendSheet, BottomSheet } from "../ui/Sheets";
import { IconQrFilled } from "../ui/NavIcons";
import { RoundedQR } from "../ui/RoundedQR";

/* ============================================================
   Send screen — official layout: rate banner, You send /
   Recipient gets, Arrives, Continue CTA, Send to RedotPay
   user, Recent recipients. Token + currency pickers work;
   Continue opens the confirm sheet.
   ============================================================ */
export function SendScreen() {
  const data = useRdp((s) => s.data);
  const showToast = useRdp((s) => s.showToast);
  const openScreen = useRdp((s) => s.openScreen);
  const localRecipients = useRdp((s) => s.localRecipients);
  const [notional, setNotional] = useState(
    data ? String(data.rates.swapNotional) : "100000"
  );
  const [fromSymbol, setFromSymbol] = useState("USDT");
  const [toCode, setToCode] = useState<"AED" | "USD" | "EUR" | "GBP" | "SAR">("AED");
  const [showTokenPicker, setShowTokenPicker] = useState(false);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  if (!data) return null;
  const { rates, recipients } = data;
  const allRecipients = [...recipients, ...localRecipients];
  const num = parseFloat(notional.replace(/,/g, "")) || 0;

  const fromAsset = data.assets.find((a) => a.symbol === fromSymbol) ?? data.assets[0];
  const usdtValue = num * fromAsset.priceUsdt;
  const feeUsdt = rates.swapFeeUsdt * fromAsset.priceUsdt;
  const gets = Math.max(
    0,
    Math.round(
      Math.max(0, usdtValue - feeUsdt) * rates.fiatPerUsdt[toCode] * 100
    ) / 100
  );

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader
        title="Send"
        actions={
          <>
            <button
              aria-label="Gift"
              onClick={() => showToast("Gift")}
              className="rdp-circle flex h-9 w-9 items-center justify-center"
            >
              <Gift className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.8} />
            </button>
            <button
              aria-label="History"
              onClick={() => openScreen("transactions")}
              className="rdp-circle flex h-9 w-9 items-center justify-center"
            >
              <FileText className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.8} />
            </button>
            <button
              aria-label="Help"
              onClick={() => showToast("Help center")}
              className="rdp-circle flex h-9 w-9 items-center justify-center"
            >
              <CircleHelp className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.8} />
            </button>
          </>
        }
      />

      <div className="flex-1 px-4 pb-32 pt-1">
        {/* Rate banner + bell */}
        <div className="flex items-center justify-between py-3">
          <button
            onClick={() => showToast("Exchange rate details")}
            className="flex h-9 items-center gap-1.5 rounded-full bg-[#17B26A]/[0.14] px-3.5 active:opacity-70"
          >
            <span className="text-[13px] font-semibold text-[#17B26A]">
              1 USDT = {rates.usdtAed} AED
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-[#17B26A]" strokeWidth={2.4} />
          </button>
          <button
            aria-label="Rate alerts"
            onClick={() => showToast("Rate alerts")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#17B26A]/[0.14]"
          >
            <Bell className="h-[16px] w-[16px] text-[#17B26A]" strokeWidth={2} />
          </button>
        </div>

        {/* You send */}
        <section className="pb-4 pt-2">
          <p className="text-[14px] text-[var(--rdp-text-2)]">You send</p>
          <div className="mt-2 flex items-center justify-between">
            <button
              onClick={() => setShowTokenPicker(true)}
              className="flex items-center gap-2 rounded-full border border-[var(--rdp-border)] px-3 py-2 active:opacity-70"
              aria-label="Sell token"
            >
              {fromSymbol === "USDT" ? (
                <UsdtBadge size={30} />
              ) : (
                <TokenLogo symbol={fromSymbol} size={30} />
              )}
              <span className="text-[15px] font-semibold text-[var(--rdp-text)]">{fromSymbol}</span>
              <ChevronDown className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
            </button>
            <input
              value={Number(notional.replace(/,/g, "")) > 0
                ? Number(notional.replace(/,/g, "")).toLocaleString("en-US")
                : notional}
              onChange={(e) => {
                const raw = e.target.value.replace(/[^0-9.]/g, "");
                setNotional(raw);
              }}
              inputMode="decimal"
              placeholder="0"
              aria-label="Amount to send"
              className="w-[48%] bg-transparent text-right text-[34px] font-bold tracking-tight text-[var(--rdp-text)] outline-none placeholder:text-[var(--rdp-text-3)]"
            />
          </div>
        </section>

        <div className="h-px bg-[var(--rdp-divider)]" />

        {/* Recipient gets */}
        <section className="pb-4 pt-4">
          <p className="text-[14px] text-[var(--rdp-text-2)]">Recipient gets</p>
          <div className="mt-2 flex items-center justify-between">
            <button
              onClick={() => setShowCurrencyPicker(true)}
              className="flex items-center gap-2 rounded-full border border-[var(--rdp-border)] px-3 py-2 active:opacity-70"
              aria-label="Receive currency"
            >
              <FiatBadgeSmall code={toCode} size={30} />
              <span className="text-[15px] font-semibold text-[var(--rdp-text)]">{toCode}</span>
              <ChevronDown className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
            </button>
            <p className="text-[34px] font-bold tracking-tight text-[var(--rdp-text)]">
              {gets.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </section>

        {/* Arrives */}
        <div className="flex items-center justify-between py-3">
          <span className="text-[14px] text-[var(--rdp-text-2)]">Arrives</span>
          <span className="text-[14px] font-semibold text-[var(--rdp-text)]">
            By this Wednesday
          </span>
        </div>

        {/* Continue CTA */}
        <button
          onClick={() => setShowConfirm(true)}
          disabled={num <= 0}
          className="rdp-btn-primary mt-2 h-[52px] w-full text-[16px]"
        >
          Continue
        </button>

        <TokenPickerSheet
          open={showTokenPicker}
          onClose={() => setShowTokenPicker(false)}
          selected={fromSymbol}
          onSelect={setFromSymbol}
        />
        <CurrencyPickerSheet
          open={showCurrencyPicker}
          onClose={() => setShowCurrencyPicker(false)}
          selected={toCode}
          onSelect={setToCode}
        />
        <ConfirmSendSheet
          open={showConfirm}
          onClose={() => setShowConfirm(false)}
          fromSymbol={fromSymbol}
          fromAmount={num}
          toCode={toCode}
          toAmount={gets}
          feeUsdt={feeUsdt}
          onConfirmed={() => showToast("Transfer submitted", "success")}
        />

        {/* Send to RedotPay user */}
        <button
          onClick={() => showToast("Send to RedotPay user — 0 fees")}
          className="mt-5 flex w-full items-center gap-2 rounded-2xl bg-[var(--rdp-surface)] px-4 py-4 text-left active:opacity-70"
        >
          <span className="text-[15px] text-[var(--rdp-text)]">Send to</span>
          <RdpLogo height={17} />
          <span className="text-[15px] text-[var(--rdp-text)]">user</span>
          <span className="rounded-full bg-[#EB0028]/[0.12] px-2 py-0.5 text-[11.5px] font-semibold text-[#EB0028]">
            No fees
          </span>
          <ChevronRight
            className="ml-auto h-4 w-4 text-[var(--rdp-text-2)]"
            strokeWidth={2}
          />
        </button>

        {/* Recent recipients */}
        <div className="mt-3 rounded-2xl bg-[var(--rdp-surface)] p-4">
          <div className="flex items-center justify-between">
            <p className="text-[15px] font-semibold text-[var(--rdp-text)]">
              Recent recipients
            </p>
            <button
              onClick={() => useRdp.getState().setTab("recipients")}
              aria-label="All recipients"
              className="text-[13px] font-medium text-[var(--rdp-text-2)]"
            >
              Manage
            </button>
          </div>
          <div className="mt-3 flex items-start gap-5">
            {allRecipients.map((r) => (
              <button
                key={r.id}
                onClick={() => showToast(`Send to ${r.name}`)}
                className="flex flex-col items-center gap-1.5 active:opacity-70"
              >
                <AvatarBear size={54} />
                <span className="text-[12px] font-medium text-[var(--rdp-text)]">
                  {r.name}
                </span>
              </button>
            ))}
            <button
              onClick={() => useRdp.getState().setTab("recipients")}
              className="flex flex-col items-center gap-1.5 active:opacity-70"
              aria-label="Add recipient"
            >
              <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full border-2 border-dashed border-[var(--rdp-text-3)]">
                <Plus className="h-5 w-5 text-[var(--rdp-text-2)]" strokeWidth={2} />
              </span>
              <span className="text-[12px] font-medium text-[var(--rdp-text-2)]">Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Fiat badge dispatcher (send screen) ---------- */
function FiatBadgeSmall({
  code,
  size,
}: {
  code: "AED" | "USD" | "EUR" | "GBP" | "SAR";
  size: number;
}) {
  if (code === "AED") return <AedBadge size={size} />;
  if (code === "USD") return <UsdBadge size={size} />;
  if (code === "EUR") return <EurBadge size={size} />;
  if (code === "GBP") return <GbpBadge size={size} />;
  return <SarBadge size={size} />;
}

/* ============================================================
   Receive screen — official layout: name + styled QR with center
   badge, Set amount row, Receive from tokens, Payment history.
   Tap the QR / address to copy; Set amount opens a real sheet.
   ============================================================ */
export function ReceiveScreen() {
  const showToast = useRdp((s) => s.showToast);
  const copy = useRdp((s) => s.copy);
  const openScreen = useRdp((s) => s.openScreen);
  const data = useRdp((s) => s.data);
  const [showAmount, setShowAmount] = useState(false);
  const [amount, setAmount] = useState("");
  const [requested, setRequested] = useState<number | null>(null);
  if (!data) return null;

  const name = data.profile.name;
  const address = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";
  const num = parseFloat(amount.replace(/[^0-9.]/g, "")) || 0;

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader
        title="Receive"
        actions={
          <>
            <button
              onClick={() => openScreen("deposit")}
              className="rdp-chip-float flex h-9 items-center gap-1.5 px-3.5 active:opacity-70"
            >
              <Plus className="h-4 w-4 text-[var(--rdp-text)]" strokeWidth={2.4} />
              <span className="text-[13.5px] font-semibold text-[var(--rdp-text)]">
                Deposit
              </span>
            </button>
            <button
              aria-label="Settings"
              onClick={() => showToast("Receive settings")}
              className="rdp-chip-float flex h-9 w-9 items-center justify-center"
            >
              <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-none text-[var(--rdp-text)]" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2.5l8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4L12 2.5z" strokeLinejoin="round" />
                <path d="M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        }
      />

      <div className="flex-1 px-4 pb-32 pt-1">
        {/* ---------- QR card ---------- */}
        <div className="rounded-3xl bg-[var(--rdp-surface)] px-5 pb-5 pt-4">
          <p className="text-center text-[17px] font-bold text-[var(--rdp-text)]">
            {name}
          </p>

          <button
            onClick={() => copy(address, "Address")}
            className="relative mx-auto mt-4 block w-max rounded-2xl bg-white p-4 active:opacity-80"
            aria-label="Copy USDT address"
          >
            <RoundedQR value={`tron:${address}?token=USDT${requested ? `&amount=${requested}` : ""}`} size={188} />
            {/* Center brand badge — red P mark with a white ring */}
            <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#EB0028] shadow-lg">
              <img
                src="/brand/p-mark.png"
                alt="RedotPay"
                className="h-[34px] w-[34px] rounded-full object-cover"
                draggable={false}
              />
            </span>
          </button>

          {/* Address + copy (like the real app under the QR) */}
          <button
            onClick={() => copy(address, "Address")}
            className="mx-auto mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--rdp-widget-inset)] px-3 py-2 active:opacity-70"
            aria-label="Copy USDT address"
          >
            <span className="truncate text-[12.5px] text-[var(--rdp-text-2)]">{address}</span>
            <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--rdp-text)]" strokeWidth={2} />
          </button>

          {/* USDT badge under QR + requested amount */}
          <div className="mt-3 flex items-center justify-center gap-2">
            <UsdtBadge size={26} />
            <span className="text-[15px] font-bold text-[#009393]">USDT</span>
            {requested && (
              <span className="text-[15px] font-bold text-[var(--rdp-text)]">
                · {requested.toLocaleString("en-US", { maximumFractionDigits: 2 })} requested
              </span>
            )}
          </div>
        </div>

        {/* ---------- Set amount row ---------- */}
        <button
          onClick={() => {
            setAmount(requested ? String(requested) : "");
            setShowAmount(true);
          }}
          className="mt-3 flex w-full items-center justify-between rounded-2xl bg-[var(--rdp-surface)] px-4 py-4 text-left active:opacity-70"
        >
          <span className="text-[15px] font-medium text-[var(--rdp-text)]">Set amount</span>
          <span className="h-5 w-px bg-[var(--rdp-divider)]" />
          <span className="text-[13.5px] text-[var(--rdp-text-2)]">
            {requested
              ? `Requesting ${requested.toLocaleString("en-US", { maximumFractionDigits: 2 })} USDT`
              : "Request a specific amount"}
          </span>
        </button>

        {/* Set amount sheet */}
        <BottomSheet
          open={showAmount}
          onClose={() => setShowAmount(false)}
          title="Request an amount"
        >
          <div className="flex items-center gap-3 rounded-2xl bg-[var(--rdp-surface)] px-4 py-4">
            <UsdtBadge size={30} />
            <input
              autoFocus
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
              inputMode="decimal"
              placeholder="0.00"
              aria-label="Requested USDT amount"
              className="flex-1 bg-transparent text-right text-[30px] font-bold tracking-tight text-[var(--rdp-text)] outline-none placeholder:text-[var(--rdp-text-3)]"
            />
          </div>
          <button
            onClick={() => {
              setRequested(num > 0 ? num : null);
              setShowAmount(false);
              showToast(num > 0 ? "Amount set — QR updated" : "Amount cleared");
            }}
            className="rdp-btn-primary mt-5 h-[50px] w-full text-[15px]"
          >
            {num > 0 ? "Set amount" : "Clear amount"}
          </button>
          <p className="pt-3 text-center text-[11.5px] text-[var(--rdp-text-3)]">
            The QR code includes the requested amount, like the real app.
          </p>
        </BottomSheet>

        {/* ---------- Receive from ---------- */}
        <div className="mt-5 flex items-center justify-between px-1">
          <span className="text-[13.5px] text-[var(--rdp-text-2)]">Receive from</span>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EB0028]">
              <img
                src="/brand/p-mark.png"
                alt="RedotPay"
                className="h-4 w-4 rounded-[3px]"
                draggable={false}
              />
            </span>
            <UsdtBadge size={28} />
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[14px] font-bold text-white"
              style={{ background: "#F7931A" }}
              aria-label="BTC"
            >
              ₿
            </span>
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold text-white"
              style={{ background: "#627EEA" }}
              aria-label="ETH"
            >
              Ξ
            </span>
          </div>
        </div>

        {/* ---------- Payment history / Print QR ---------- */}
        <div className="mt-3 overflow-hidden rounded-2xl bg-[var(--rdp-surface)]">
          <button
            onClick={() => openScreen("transactions")}
            className="flex w-full items-center gap-3.5 border-b border-[var(--rdp-border)] px-4 py-4 text-left active:opacity-70"
          >
            <span className="rdp-circle flex h-10 w-10 items-center justify-center bg-[var(--rdp-surface-2)]">
              <FileText className="h-[18px] w-[18px] text-[var(--rdp-text)]" strokeWidth={1.8} />
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-[var(--rdp-text)]">
                Payment history
              </span>
              <span className="mt-0.5 block text-[12.5px] text-[var(--rdp-text-2)]">
                View your income and expenses
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-[var(--rdp-text-3)]" strokeWidth={2} />
          </button>
          <button
            onClick={() => showToast("QR code downloaded")}
            className="flex w-full items-center gap-3.5 px-4 py-4 text-left active:opacity-70"
          >
            <span className="rdp-circle flex h-10 w-10 items-center justify-center bg-[var(--rdp-surface-2)]">
              <IconQrFilled className="h-[18px] w-[18px] text-[var(--rdp-text)]" />
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-[var(--rdp-text)]">
                Print QR code
              </span>
              <span className="mt-0.5 block text-[12.5px] text-[var(--rdp-text-2)]">
                Download signs to print at the counter
              </span>
            </span>
            <ChevronRight className="h-4 w-4 text-[var(--rdp-text-3)]" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Scan screen — camera viewfinder (dark like a live camera,
   white corner brackets + scan line, exactly like the original
   scanner overlay).
   ============================================================ */
export function ScanScreen() {
  const showToast = useRdp((s) => s.showToast);
  return (
    <div className="rdp-screen-in flex min-h-full flex-col bg-black">
      <div className="safe-top sticky top-0 z-30 bg-black/80 backdrop-blur-xl">
        <div className="relative flex h-[52px] items-center px-4">
          <button
            onClick={() => useRdp.getState().closeScreen()}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full active:bg-white/10"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" stroke="white" strokeWidth={2} fill="none" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <h1 className="pointer-events-none absolute inset-x-0 text-center text-[17px] font-semibold text-white">
            Scan QR code
          </h1>
        </div>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 pb-32">
        <div className="relative h-64 w-64">
          {/* Scanner frame corners */}
          <span className="absolute left-0 top-0 h-10 w-10 rounded-tl-2xl border-l-[3px] border-t-[3px] border-white" />
          <span className="absolute right-0 top-0 h-10 w-10 rounded-tr-2xl border-r-[3px] border-t-[3px] border-white" />
          <span className="absolute bottom-0 left-0 h-10 w-10 rounded-bl-2xl border-b-[3px] border-l-[3px] border-white" />
          <span className="absolute bottom-0 right-0 h-10 w-10 rounded-br-2xl border-b-[3px] border-r-[3px] border-white" />
          {/* Scan line */}
          <div className="rdp-pulse absolute inset-x-6 top-1/2 h-[2px] bg-white" />
        </div>
        <p className="text-center text-[14px] text-white/60">
          Point your camera at a QR code to scan
        </p>
        <button
          onClick={() => showToast("Camera unavailable in demo")}
          className="h-12 rounded-full bg-[#F8F8FA] px-8 text-[14px] font-semibold text-black active:opacity-85"
        >
          Open camera
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   More menu — additional services
   ============================================================ */
export function MoreScreen() {
  const openScreen = useRdp((s) => s.openScreen);
  const setTab = useRdp((s) => s.setTab);
  const showToast = useRdp((s) => s.showToast);

  const items = [
    { icon: ChartLine, label: "Trade", sub: "Buy and sell crypto", action: () => setTab("trade") },
    { icon: Smartphone, label: "Top up", sub: "Buy crypto with card", action: () => openScreen("under-review") },
    { icon: CreditCard, label: "Virtual cards", sub: "Create disposable cards", action: () => openScreen("under-review") },
    { icon: Repeat, label: "Recurring buy", sub: "Automate purchases", action: () => openScreen("under-review") },
    { icon: Landmark, label: "Bank transfer", sub: "Deposit via SEPA / SWIFT", action: () => openScreen("bank-transfer") },
    { icon: Gift, label: "Rewards", sub: "Points and referral program", action: () => openScreen("invite") },
    { icon: ShieldCheck, label: "Security", sub: "2FA, devices, limits", action: () => openScreen("under-review") },
    { icon: Headphones, label: "Support", sub: "24/7 live chat", action: () => openScreen("under-review") },
  ];

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="More" />
      <div className="flex-1 px-4 pb-32 pt-2">
        {items.map(({ icon: Icon, label, sub, action }) => (
          <button
            key={label}
            onClick={action}
            className="flex w-full items-center gap-3.5 border-b border-[var(--rdp-border)] py-4 text-left active:opacity-70"
          >
            <span className="rdp-circle flex h-[46px] w-[46px] items-center justify-center">
              <Icon className="h-[20px] w-[20px] text-[var(--rdp-text)]" strokeWidth={1.8} />
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-[var(--rdp-text)]">
                {label}
              </span>
              <span className="mt-0.5 block text-[12.5px] text-[var(--rdp-text-2)]">
                {sub}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Deposit screen — funding methods
   ============================================================ */
export function DepositScreen() {
  const showToast = useRdp((s) => s.showToast);
  const openScreen = useRdp((s) => s.openScreen);

  const methods = [
    {
      icon: IconQrFilled,
      title: "Crypto deposit",
      sub: "USDT, BTC, ETH and more · 0 fees",
      action: () => openScreen("receive"),
    },
    {
      icon: Landmark,
      title: "Bank transfer",
      sub: "SEPA / SWIFT to your virtual account",
      action: () => openScreen("bank-transfer"),
    },
    {
      icon: CreditCard,
      title: "Card top-up",
      sub: "Instant buy with credit / debit card",
      action: () => openScreen("under-review"),
    },
  ];

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="Deposit" />
      <div className="flex-1 px-4 pb-32 pt-2">
        {methods.map(({ icon: Icon, title, sub, action }) => (
          <button
            key={title}
            onClick={action}
            className="mb-3 flex w-full items-center gap-3.5 rounded-2xl bg-[var(--rdp-surface)] p-4 text-left active:opacity-70"
          >
            <span className="rdp-circle flex h-11 w-11 items-center justify-center bg-[var(--rdp-surface-2)]">
              <Icon className="h-5 w-5 text-[var(--rdp-text)]" />
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-[var(--rdp-text)]">
                {title}
              </span>
              <span className="mt-0.5 block text-[12.5px] text-[var(--rdp-text-2)]">
                {sub}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Scan action re-export (used by Home)
   ============================================================ */
export { ScanLine };

/* ============================================================
   Invite screen — referral code with copy + share, reward
   steps, like the real app's invite page.
   ============================================================ */
export function InviteScreen() {
  const copy = useRdp((s) => s.copy);
  const showToast = useRdp((s) => s.showToast);
  const data = useRdp((s) => s.data);
  if (!data) return null;

  const code = `RDOT-${data.profile.uid.slice(-6)}`;
  const link = `https://redotpay.app/invite/${code}`;

  const share = async () => {
    const text = "Join me on RedotPay — get $20 when you sign up and top up!";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Invite friends", text, url: link });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${link}`);
      showToast("Invite link copied");
    } catch {
      /* user cancelled the share sheet */
    }
  };

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="Invite friends" />

      <div className="flex-1 px-4 pb-32 pt-2">
        {/* Hero */}
        <section className="rdp-promo-gradient flex flex-col items-center gap-2.5 rounded-[22px] px-6 py-8 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/70">
            <UserPlus className="h-7 w-7 text-white" strokeWidth={2} />
          </span>
          <p className="text-[20px] font-bold text-white">Earn up to 40% commission</p>
          <p className="text-[13px] leading-relaxed text-white/75">
            Share your code — friends get $20 after their first top-up,
            you earn commission on their fees.
          </p>
        </section>

        {/* Referral code */}
        <section className="rdp-card mt-4 flex items-center justify-between px-4 py-4">
          <div>
            <p className="text-[13px] text-[var(--rdp-text-2)]">Your referral code</p>
            <p className="mt-1 text-[19px] font-bold tracking-[0.06em] text-[var(--rdp-text)]">
              {code}
            </p>
          </div>
          <button
            onClick={() => copy(code, "Referral code")}
            className="rdp-circle flex h-10 w-10 items-center justify-center active:opacity-70"
            aria-label="Copy referral code"
          >
            <Copy className="h-[18px] w-[18px] text-[var(--rdp-text)]" strokeWidth={2} />
          </button>
        </section>

        {/* Share CTA */}
        <button
          onClick={share}
          className="rdp-btn-primary mt-4 h-[52px] w-full text-[16px]"
        >
          Share invite
        </button>

        {/* How it works */}
        <section className="mt-7">
          <h2 className="pb-1 text-[17px] font-semibold text-[var(--rdp-text)]">
            How it works
          </h2>
          {[
            {
              n: 1,
              t: "Share your code",
              d: "Send it to friends via any chat app.",
            },
            {
              n: 2,
              t: "They sign up & top up",
              d: "Your friend registers with your code and makes their first top-up.",
            },
            {
              n: 3,
              t: "You both earn",
              d: "They get $20, you earn up to 40% commission on their fees.",
            },
          ].map((s) => (
            <div
              key={s.n}
              className="flex items-start gap-3.5 border-b border-[var(--rdp-border)] py-4 last:border-b-0"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EB0028]/[0.12] text-[13px] font-bold text-[#EB0028]">
                {s.n}
              </span>
              <div>
                <p className="text-[15px] font-semibold text-[var(--rdp-text)]">{s.t}</p>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-[var(--rdp-text-2)]">
                  {s.d}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

/* ============================================================
   Bank transfer screen — the user's real VBA account details
   (from the reference app's deposit data), all copyable.
   ============================================================ */
export function BankTransferScreen() {
  const copy = useRdp((s) => s.copy);
  const data = useRdp((s) => s.data);
  if (!data) return null;

  const deposit = data.transactions.find((t) => t.kind === "deposit" && t.receiver);
  const receiver = deposit?.receiver;
  const payer = deposit?.payer;

  const rows = receiver
    ? [
        { label: "Account name", value: receiver.name },
        { label: "Account number", value: receiver.account, copy: true },
        { label: "BIC / SWIFT", value: receiver.bic ?? "—", copy: true },
        ...(payer
          ? [
              { label: "Reference bank", value: payer.bank ?? "—" },
              { label: "Reference BIC", value: payer.swift ?? "—", copy: true },
            ]
          : []),
      ]
    : [];

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="Bank transfer" />

      <div className="flex-1 px-4 pb-32 pt-2">
        <div className="rounded-2xl bg-[#F5A623]/[0.12] px-4 py-3.5">
          <p className="text-[13px] leading-relaxed text-[#F5A623]">
            SEPA transfers usually arrive within 1 business day; SWIFT in 1–3
            business days. Use your account number as the reference.
          </p>
        </div>

        <h2 className="pb-1 pt-6 text-[17px] font-semibold text-[var(--rdp-text)]">
          Your virtual account
        </h2>
        <div className="rdp-card px-4">
          {rows.map((r) => (
            <button
              key={r.label}
              onClick={() => r.copy && copy(r.value, r.label)}
              className={`flex w-full items-center gap-3 border-b border-[var(--rdp-border)] py-3.5 text-left last:border-b-0 ${
                r.copy ? "active:opacity-70" : ""
              }`}
            >
              <span className="w-[118px] shrink-0 text-[13.5px] text-[var(--rdp-text-2)]">
                {r.label}
              </span>
              <span className="flex-1 break-all text-right text-[13.5px] font-semibold text-[var(--rdp-text)]">
                {r.value}
              </span>
              {r.copy && (
                <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--rdp-text-2)]" strokeWidth={2} />
              )}
            </button>
          ))}
        </div>

        <p className="pt-4 text-[12.5px] leading-relaxed text-[var(--rdp-text-2)]">
          Only transfers from an account in your own name are accepted — the
          same rule shown on your deposit details.
        </p>
      </div>
    </div>
  );
}

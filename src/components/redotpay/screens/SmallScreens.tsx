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
  Plus,
  ChartLine,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { ScreenHeader } from "../ScreenHeader";
import { SwapWidget } from "./HomeScreen";
import { useState } from "react";
import { UsdtBadge, AedBadge, AvatarBear, RdpLogo } from "../brand";
import { IconQrFilled } from "../ui/NavIcons";
import { RoundedQR } from "../ui/RoundedQR";

/* ============================================================
   Send screen — official layout: rate banner, You send /
   Recipient gets, Arrives, Continue CTA, Send to RedotPay
   user, Recent recipients.
   ============================================================ */
export function SendScreen() {
  const data = useRdp((s) => s.data);
  const showToast = useRdp((s) => s.showToast);
  const openScreen = useRdp((s) => s.openScreen);
  const [notional, setNotional] = useState(
    data ? String(data.rates.swapNotional) : "100000"
  );

  if (!data) return null;
  const { rates, recipients } = data;
  const num = parseFloat(notional.replace(/,/g, "")) || 0;
  const gets = Math.max(
    0,
    Math.round((num - rates.swapFeeUsdt) * rates.usdtAed * 100) / 100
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
            className="flex h-9 items-center gap-1.5 rounded-full bg-[var(--rdp-green)]/[0.12] px-3.5 active:opacity-70"
          >
            <span className="text-[13px] font-medium text-[var(--rdp-green)]">
              1 USDT = {rates.usdtAed} AED
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-[var(--rdp-green)]" strokeWidth={2.4} />
          </button>
          <button
            aria-label="Rate alerts"
            onClick={() => showToast("Rate alerts")}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--rdp-green)]/[0.12]"
          >
            <Bell className="h-[16px] w-[16px] text-[var(--rdp-green)]" strokeWidth={2} />
          </button>
        </div>

        {/* You send */}
        <section className="pb-4 pt-2">
          <p className="text-[14px] text-[var(--rdp-text-2)]">You send</p>
          <div className="mt-2 flex items-center justify-between">
            <button
              onClick={() => showToast("Select token")}
              className="flex items-center gap-2 rounded-full border border-[var(--rdp-border)] px-3 py-2 active:opacity-70"
              aria-label="Sell token"
            >
              <UsdtBadge size={30} />
              <span className="text-[15px] font-semibold text-[var(--rdp-text)]">USDT</span>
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

        <div className="h-[0.5px] bg-[var(--rdp-divider)]" />

        {/* Recipient gets */}
        <section className="pb-4 pt-4">
          <p className="text-[14px] text-[var(--rdp-text-2)]">Recipient gets</p>
          <div className="mt-2 flex items-center justify-between">
            <button
              onClick={() => showToast("Select currency")}
              className="flex items-center gap-2 rounded-full border border-[var(--rdp-border)] px-3 py-2 active:opacity-70"
              aria-label="Receive currency"
            >
              <AedBadge size={30} />
              <span className="text-[15px] font-semibold text-[var(--rdp-text)]">AED</span>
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
          onClick={() => showToast("Transfer submitted", "success")}
          disabled={num <= 0}
          className="rdp-btn-primary mt-2 h-[52px] w-full text-[16px]"
        >
          Continue
        </button>

        {/* Send to RedotPay user */}
        <button
          onClick={() => showToast("Send to RedotPay user — 0 fees")}
          className="mt-5 flex w-full items-center gap-2 rounded-2xl bg-[var(--rdp-surface)] px-4 py-4 text-left active:opacity-70"
        >
          <span className="text-[15px] text-[var(--rdp-text)]">Send to</span>
          <RdpLogo height={17} />
          <span className="text-[15px] text-[var(--rdp-text)]">user</span>
          <span className="rounded-full bg-[#FDE9F0] px-2 py-0.5 text-[11.5px] font-medium text-[#F5306E]">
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
            {recipients.map((r) => (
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
              onClick={() => showToast("Add recipient")}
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

/* ============================================================
   Receive screen — official layout: name + styled QR with center
   badge, Set amount row, Receive from tokens, Payment history.
   ============================================================ */
export function ReceiveScreen() {
  const showToast = useRdp((s) => s.showToast);
  const openScreen = useRdp((s) => s.openScreen);
  const data = useRdp((s) => s.data);
  if (!data) return null;

  const name = data.profile.name;
  const address = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";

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

          <div className="relative mx-auto mt-4 w-max rounded-2xl bg-white p-4">
            <RoundedQR value={`tron:${address}?token=USDT`} size={188} />
            {/* Center brand badge — red P mark with a white ring */}
            <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#EB0028] shadow-lg">
              <img
                src="/brand/p-mark.png"
                alt="RedotPay"
                className="h-[34px] w-[34px] rounded-full object-cover"
                draggable={false}
              />
            </span>
          </div>

          {/* USDT badge under QR */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <UsdtBadge size={26} />
            <span className="text-[15px] font-bold text-[#009090]">USDT</span>
          </div>
        </div>

        {/* ---------- Set amount row ---------- */}
        <button
          onClick={() => showToast("Set amount")}
          className="mt-3 flex w-full items-center justify-between rounded-2xl bg-[var(--rdp-surface)] px-4 py-4 text-left active:opacity-70"
        >
          <span className="text-[15px] font-medium text-[var(--rdp-text)]">Set amount</span>
          <span className="h-5 w-[0.5px] bg-[var(--rdp-divider)]" />
          <span className="text-[13.5px] text-[var(--rdp-text-2)]">Request a specific amount</span>
        </button>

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
            className="flex w-full items-center gap-3.5 rdp-hairline-b px-4 py-4 text-left active:opacity-70"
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
    { icon: Smartphone, label: "Top up", sub: "Buy crypto with card", action: () => showToast("Top up") },
    { icon: CreditCard, label: "Virtual cards", sub: "Create disposable cards", action: () => openScreen("under-review") },
    { icon: Repeat, label: "Recurring buy", sub: "Automate purchases", action: () => showToast("Recurring buy") },
    { icon: Landmark, label: "Bank transfer", sub: "Deposit via SEPA / SWIFT", action: () => openScreen("deposit") },
    { icon: Gift, label: "Rewards", sub: "Points and referral program", action: () => showToast("Rewards") },
    { icon: ShieldCheck, label: "Security", sub: "2FA, devices, limits", action: () => showToast("Security") },
    { icon: Headphones, label: "Support", sub: "24/7 live chat", action: () => showToast("Support") },
  ];

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="More" />
      <div className="flex-1 px-4 pb-32 pt-2">
        {items.map(({ icon: Icon, label, sub, action }) => (
          <button
            key={label}
            onClick={action}
            className="flex w-full items-center gap-3.5 rdp-hairline-b py-4 text-left active:opacity-70"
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
      action: () => showToast("Bank transfer details"),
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

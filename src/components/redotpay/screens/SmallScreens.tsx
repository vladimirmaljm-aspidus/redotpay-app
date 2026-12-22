"use client";

import {
  ScanLine,
  QrCode,
  Send,
  MoreHorizontal,
  Smartphone,
  CreditCard,
  Repeat,
  Landmark,
  Gift,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { ScreenHeader } from "../ScreenHeader";
import { SwapWidget } from "./HomeScreen";
import { QRCodeSVG } from "qrcode.react";

/* ============================================================
   Send screen — full-screen swap/transfer flow
   ============================================================ */
export function SendScreen() {
  return (
    <div className="rdp-screen-in flex min-h-full flex-col bg-black">
      <ScreenHeader title="Send" />
      <div className="flex-1 px-4 pb-32 pt-2">
        <p className="pb-3 text-[13.5px] text-[#8E8E93]">
          Choose the amount and currency to send
        </p>
        <SwapWidget />
      </div>
    </div>
  );
}

/* ============================================================
   Receive screen — deposit address QR
   ============================================================ */
export function ReceiveScreen() {
  const showToast = useRdp((s) => s.showToast);
  const address = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";
  return (
    <div className="rdp-screen-in flex min-h-full flex-col bg-black">
      <ScreenHeader title="Receive" />
      <div className="flex flex-1 flex-col items-center gap-5 px-6 pb-32 pt-6">
        <div className="rounded-3xl bg-white p-5">
          <QRCodeSVG
            value={`tron:${address}?token=USDT`}
            size={208}
            bgColor="#FFFFFF"
            fgColor="#000000"
            level="M"
          />
        </div>
        <div className="w-full rounded-2xl bg-[#1C1C1E] p-4">
          <p className="text-[12px] text-[#8E8E93]">USDT · TRC20 address</p>
          <p className="mt-1 break-all text-[13.5px] font-medium text-white">
            {address}
          </p>
          <button
            onClick={() => {
              try {
                navigator.clipboard.writeText(address);
                showToast("Address copied");
              } catch {
                showToast("Copy not available");
              }
            }}
            className="mt-3 w-full rounded-full bg-[#2A2A2C] py-2.5 text-[13.5px] font-semibold text-white active:opacity-70"
          >
            Copy address
          </button>
        </div>
        <p className="text-center text-[12px] leading-relaxed text-[#48484A]">
          Only send USDT (TRC20) to this address. Sending other assets may
          result in permanent loss.
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   Scan screen — camera placeholder
   ============================================================ */
export function ScanScreen() {
  const showToast = useRdp((s) => s.showToast);
  return (
    <div className="rdp-screen-in flex min-h-full flex-col bg-black">
      <ScreenHeader title="Scan" />
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 pb-32">
        <div className="relative h-64 w-64">
          {/* Scanner frame corners */}
          <span className="absolute left-0 top-0 h-10 w-10 rounded-tl-2xl border-l-[3px] border-t-[3px] border-[#EB0028]" />
          <span className="absolute right-0 top-0 h-10 w-10 rounded-tr-2xl border-r-[3px] border-t-[3px] border-[#EB0028]" />
          <span className="absolute bottom-0 left-0 h-10 w-10 rounded-bl-2xl border-b-[3px] border-l-[3px] border-[#EB0028]" />
          <span className="absolute bottom-0 right-0 h-10 w-10 rounded-br-2xl border-b-[3px] border-r-[3px] border-[#EB0028]" />
          {/* Scan line */}
          <div className="rdp-pulse absolute inset-x-6 top-1/2 h-[2px] bg-[#EB0028]" />
        </div>
        <p className="text-center text-[14px] text-[#8E8E93]">
          Point your camera at a QR code to scan
        </p>
        <button
          onClick={() => showToast("Camera unavailable in demo")}
          className="rdp-btn-white h-12 px-8 text-[14px]"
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
  const showToast = useRdp((s) => s.showToast);

  const items = [
    { icon: Smartphone, label: "Top up", sub: "Buy crypto with card", action: () => showToast("Top up") },
    { icon: CreditCard, label: "Virtual cards", sub: "Create disposable cards", action: () => openScreen("under-review") },
    { icon: Repeat, label: "Recurring buy", sub: "Automate purchases", action: () => showToast("Recurring buy") },
    { icon: Landmark, label: "Bank transfer", sub: "Deposit via SEPA / SWIFT", action: () => openScreen("deposit") },
    { icon: Gift, label: "Rewards", sub: "Points and referral program", action: () => showToast("Rewards") },
    { icon: ShieldCheck, label: "Security", sub: "2FA, devices, limits", action: () => showToast("Security") },
    { icon: Headphones, label: "Support", sub: "24/7 live chat", action: () => showToast("Support") },
  ];

  return (
    <div className="rdp-screen-in flex min-h-full flex-col bg-black">
      <ScreenHeader title="More" />
      <div className="flex-1 px-4 pb-32 pt-2">
        {items.map(({ icon: Icon, label, sub, action }) => (
          <button
            key={label}
            onClick={action}
            className="flex w-full items-center gap-3.5 border-b border-white/[0.06] py-4 text-left active:opacity-70"
          >
            <span className="rdp-circle flex h-[46px] w-[46px] items-center justify-center">
              <Icon className="h-[20px] w-[20px] text-white" strokeWidth={1.8} />
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-white">
                {label}
              </span>
              <span className="mt-0.5 block text-[12.5px] text-[#8E8E93]">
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
      icon: QrCode,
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
    <div className="rdp-screen-in flex min-h-full flex-col bg-black">
      <ScreenHeader title="Deposit" />
      <div className="flex-1 px-4 pb-32 pt-2">
        {methods.map(({ icon: Icon, title, sub, action }) => (
          <button
            key={title}
            onClick={action}
            className="mb-3 flex w-full items-center gap-3.5 rounded-2xl bg-[#1C1C1E] p-4 text-left active:opacity-70"
          >
            <span className="rdp-circle flex h-11 w-11 items-center justify-center bg-[#2A2A2C]">
              <Icon className="h-5 w-5 text-white" strokeWidth={1.8} />
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-semibold text-white">
                {title}
              </span>
              <span className="mt-0.5 block text-[12.5px] text-[#8E8E93]">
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

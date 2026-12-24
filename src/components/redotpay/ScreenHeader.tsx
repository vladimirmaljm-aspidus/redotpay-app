"use client";

import { ArrowLeft, Share2, CircleHelp } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";

/**
 * Screen header for stacked (non-tab) screens:
 * back arrow on the left, centered title, optional action buttons.
 * Respects the Dynamic Island safe area on top.
 */
export function ScreenHeader({
  title,
  onBack,
  actions,
}: {
  title: string;
  onBack?: () => void;
  actions?: React.ReactNode;
}) {
  const closeScreen = useRdp((s) => s.closeScreen);
  const back = onBack ?? closeScreen;
  return (
    <header className="rdp-header safe-top sticky top-0 z-30">
      <div className="relative flex h-[52px] items-center px-4">
        <button
          onClick={back}
          aria-label="Back"
          className="flex h-10 w-10 items-center justify-center rounded-full active:bg-[var(--rdp-divider)]"
        >
          <ArrowLeft className="h-[22px] w-[22px] text-[var(--rdp-text)]" strokeWidth={2.5} />
        </button>
        {title && (
          <h1 className="pointer-events-none absolute inset-x-0 text-center text-[17px] font-semibold text-[var(--rdp-text)]">
            {title}
          </h1>
        )}
        <div className="ml-auto flex items-center gap-2">{actions}</div>
      </div>
    </header>
  );
}

/** Circular header action button (export / clear). Filled dark
 *  #1A1A1A circle like the original app's list screens. */
export function HeaderAction({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex h-[33px] w-[33px] items-center justify-center rounded-full bg-[var(--rdp-tx-circle)] active:opacity-70"
    >
      {children}
    </button>
  );
}

/** Help + share pair used on detail screens. */
export function HelpShareActions() {
  const showToast = useRdp((s) => s.showToast);
  return (
    <>
      <HeaderAction label="Help" onClick={() => showToast("Help center coming soon")}>
        <CircleHelp className="h-[18px] w-[18px] text-[var(--rdp-text)]" strokeWidth={1.8} />
      </HeaderAction>
      <HeaderAction label="Share" onClick={() => showToast("Receipt shared")}>
        <Share2 className="h-[18px] w-[18px] text-[var(--rdp-text)]" strokeWidth={1.8} />
      </HeaderAction>
    </>
  );
}

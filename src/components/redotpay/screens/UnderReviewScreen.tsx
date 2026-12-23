"use client";

import { Clock } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { ScreenHeader } from "../ScreenHeader";

/** "Under review" status screen — yellow clock, minimal. */
export function UnderReviewScreen() {
  const closeScreen = useRdp((s) => s.closeScreen);

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="RedotPay" />

      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 pb-24">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F5A623]/15">
          <Clock className="h-10 w-10 text-[#F5A623]" strokeWidth={1.8} />
        </span>
        <h1 className="text-[20px] font-semibold text-[var(--rdp-text)]">Under review</h1>
        <p className="text-center text-[14px] text-[var(--rdp-text-2)]">
          Please wait for the review to complete.
        </p>
      </div>

      <div className="px-4 pb-10">
        <button
          onClick={closeScreen}
          className="rdp-btn-primary h-[52px] w-full text-[16px]"
        >
          OK
        </button>
      </div>
    </div>
  );
}

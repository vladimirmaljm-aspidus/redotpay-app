"use client";

import { useState } from "react";
import { Delete } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { PMark } from "../brand";
import { cn } from "@/lib/utils";

/* ============================================================
   Passcode lock — the app's only login step (like the original:
   unlock with a 6-digit passcode, iOS-style keypad).
   Demo passcode: 282456.
   ============================================================ */

const PASSCODE = "282456";
const DOTS = 6;

export function PasscodeScreen() {
  const unlock = useRdp((s) => s.unlock);
  const [digits, setDigits] = useState("");
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);

  const press = (d: string) => {
    if (shaking || digits.length >= DOTS) return;
    const next = digits + d;
    setDigits(next);
    if (next.length === DOTS) {
      if (next === PASSCODE) {
        // small pause so the last dot visibly fills before unlocking
        window.setTimeout(() => unlock(), 220);
      } else {
        window.setTimeout(() => {
          setError(true);
          setShaking(true);
          window.setTimeout(() => {
            setShaking(false);
            setDigits("");
            setError(false);
          }, 750);
        }, 180);
      }
    }
  };

  const backspace = () => {
    if (shaking) return;
    setDigits((d) => d.slice(0, -1));
  };

  return (
    <div className="rdp-page fixed inset-0 z-[70] flex flex-col items-center">
      {/* ---------- Brand + prompt ---------- */}
      <div className="flex w-full flex-1 flex-col items-center justify-end px-6 pb-8 pt-safe">
        <PMark size={44} />
        <h1 className="mt-7 text-[18px] font-semibold text-[var(--rdp-text)]">
          Enter passcode
        </h1>
        {error ? (
          <p className="mt-2.5 text-[13.5px] font-medium text-[var(--rdp-red)]">
            Wrong passcode, try again
          </p>
        ) : (
          <p className="mt-2.5 text-[13.5px] text-[var(--rdp-text-2)]">
            Enter your {DOTS}-digit passcode to unlock
          </p>
        )}

        {/* ---------- Dots ---------- */}
        <div
          className={cn("mt-8 flex items-center gap-[18px]", shaking && "rdp-shake")}
          role="status"
          aria-label={`${digits.length} of ${DOTS} digits entered`}
        >
          {Array.from({ length: DOTS }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-[13px] w-[13px] rounded-full border-[1.5px] transition-colors duration-150",
                error
                  ? i < digits.length
                    ? "border-[var(--rdp-red)] bg-[var(--rdp-red)]"
                    : "border-[var(--rdp-red)]"
                  : i < digits.length
                    ? "border-[var(--rdp-text)] bg-[var(--rdp-text)]"
                    : "border-[var(--rdp-text-3)]"
              )}
            />
          ))}
        </div>
      </div>

      {/* ---------- Keypad ---------- */}
      <div className="flex w-full flex-col items-center gap-[14px] px-6 pb-safe pb-14">
        {[["1", "2", "3"], ["4", "5", "6"], ["7", "8", "9"]].map((row) => (
          <div key={row[0]} className="flex items-center gap-[22px]">
            {row.map((d) => (
              <KeypadKey key={d} digit={d} onPress={() => press(d)} />
            ))}
          </div>
        ))}
        <div className="flex items-center gap-[22px]">
          {/* empty spacer keeps the 0 key centered like iOS */}
          <span className="h-[74px] w-[74px]" />
          <KeypadKey digit="0" onPress={() => press("0")} />
          <button
            onClick={backspace}
            aria-label="Delete"
            className={cn(
              "flex h-[74px] w-[74px] items-center justify-center rounded-full transition-opacity active:opacity-60",
              digits.length === 0 && !shaking
                ? "opacity-30"
                : "opacity-100"
            )}
          >
            <Delete className="h-[26px] w-[26px] text-[var(--rdp-text)]" strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </div>
  );
}

function KeypadKey({ digit, onPress }: { digit: string; onPress: () => void }) {
  return (
    <button
      onClick={onPress}
      aria-label={digit}
      className="flex h-[74px] w-[74px] select-none items-center justify-center rounded-full bg-[var(--rdp-surface)] text-[28px] font-normal text-[var(--rdp-text)] transition-transform duration-75 active:scale-95 active:opacity-70"
    >
      {digit}
    </button>
  );
}

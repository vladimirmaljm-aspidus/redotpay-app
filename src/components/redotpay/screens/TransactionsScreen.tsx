"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount, fmtShortTime, groupByDay } from "@/lib/redotpay/format";
import { statusColor } from "../brand";
import { TxIcon } from "../ui/TxIcon";
import { PullToRefresh } from "../ui/PullToRefresh";
import { ScreenHeader, HeaderAction } from "../ScreenHeader";
import { cn } from "@/lib/utils";

type TypeFilter = "All Types" | "Card" | "Deposit";
type CurrencyFilter = "All currencies" | "AED" | "EUR";

/* Pixel-matched to IMG_7048: 33px chips with #CACACA text on
   #232324, 13.5px bold date headers, 42px #1A1A1A row icons,
   14px semibold merchants, 11.5px gray sub-lines, 13.5px
   semibold white amounts, orange/teal statuses. */
export function TransactionsScreen() {
  const data = useRdp((s) => s.data);
  const openScreen = useRdp((s) => s.openScreen);
  const showToast = useRdp((s) => s.showToast);
  const refresh = useRdp((s) => s.refresh);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("All Types");
  const [currencyFilter, setCurrencyFilter] = useState<CurrencyFilter>("All currencies");

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.transactions.filter((t) => {
      if (typeFilter === "Card" && t.kind !== "card") return false;
      if (typeFilter === "Deposit" && t.kind !== "deposit") return false;
      if (currencyFilter !== "All currencies" && t.currency !== currencyFilter)
        return false;
      return true;
    });
  }, [data, typeFilter, currencyFilter]);

  const groups = useMemo(() => groupByDay(filtered), [filtered]);

  if (!data) return null;

  /* Header + filter chips stay fixed; the list scrolls beneath them with
     its own pull-to-refresh — in the original the P mark appears exactly
     between the chips row and the first day group while loading. */
  return (
    <div className="rdp-screen-in rdp-page flex h-full flex-col overflow-hidden">
      <ScreenHeader
        title="Transactions"
        actions={
          <HeaderAction
            label="Export"
            onClick={() => showToast("Statement exported")}
          >
            <Download className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.8} />
          </HeaderAction>
        }
      />

      {/* Filter chips — 33px tall, #CACACA text (pixel-matched) */}
      <div className="flex shrink-0 gap-[13px] px-4 pb-2 pt-3">
        <FilterChip
          label={typeFilter}
          onClick={() => {
            // cycle: All → Card → Deposit
            setTypeFilter(
              typeFilter === "All Types" ? "Card" : typeFilter === "Card" ? "Deposit" : "All Types"
            );
          }}
        />
        <FilterChip
          label={currencyFilter}
          onClick={() => {
            setCurrencyFilter(
              currencyFilter === "All currencies"
                ? "AED"
                : currencyFilter === "AED"
                  ? "EUR"
                  : "All currencies"
            );
          }}
        />
        <FilterChip label="Date" onClick={() => showToast("Select date range")} />
      </div>

      {/* Grouped list — own scroller + pull-to-refresh */}
      <PullToRefresh className="min-h-0 flex-1" onRefresh={refresh}>
        <div className="px-4 pb-24">
          {groups.length === 0 && (
            <p className="py-16 text-center text-[14px] text-[var(--rdp-text-2)]">
              No transactions match the filters
            </p>
          )}
          {groups.map((g) => (
            <section key={g.day} className="mb-1">
              <p className="pb-[7px] pt-[22px] text-[13.5px] font-bold text-[var(--rdp-text)]">
                {g.day}
              </p>
              {g.items.map((tx) => (
                <button
                  key={tx.id}
                  onClick={() =>
                    openScreen(
                      tx.kind === "deposit" ? "deposit-detail" : "tx-detail",
                      tx
                    )
                  }
                  className="flex w-full items-center gap-[14px] py-[13px] text-left active:opacity-70"
                >
                  <TxIcon icon={tx.icon} size={42} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold text-[var(--rdp-text)]">
                      {tx.merchant}
                    </p>
                    {tx.cardLast4 && (
                      <p className="mt-[5px] flex items-center gap-[5px] text-[11.5px] font-normal text-[var(--rdp-tx-sub)]">
                        <span className="flex items-center gap-[3px]">
                          <span className="h-[3px] w-[3px] rounded-full bg-current" />
                          <span className="h-[3px] w-[3px] rounded-full bg-current" />
                        </span>
                        {tx.cardLast4}
                      </p>
                    )}
                    <p className="mt-[4px] text-[11.5px] font-normal text-[var(--rdp-tx-sub)]">
                      {fmtShortTime(tx.timestamp)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[13.5px] font-semibold text-[var(--rdp-text)]">
                      {fmtAmount(tx.amount)} {tx.currency}
                    </p>
                    <p
                      className={cn(
                        "mt-[4px] text-[12px] font-medium",
                        statusColor(tx.status)
                      )}
                    >
                      {tx.status}
                    </p>
                  </div>
                </button>
              ))}
            </section>
          ))}
        </div>
      </PullToRefresh>
    </div>
  );
}

function FilterChip({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex h-[33px] shrink-0 items-center rounded-full bg-[var(--rdp-surface)] px-[17px] active:opacity-70"
    >
      <span className="whitespace-nowrap text-[13px] font-normal text-[var(--rdp-seg-idle)]">
        {label}
      </span>
    </button>
  );
}

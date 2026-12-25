"use client";

import { useMemo, useState } from "react";
import { Download, Check, CalendarDays } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { fmtAmount, fmtShortTime, groupByDay } from "@/lib/redotpay/format";
import { statusColor } from "../brand";
import { TxIcon } from "../ui/TxIcon";
import { PullToRefresh } from "../ui/PullToRefresh";
import { ScreenHeader, HeaderAction } from "../ScreenHeader";
import { cn } from "@/lib/utils";
import type { Transaction } from "@/lib/redotpay/types";

type TypeFilter = "All Types" | "Card" | "Deposit";
type CurrencyFilter = "All currencies" | "AED" | "EUR";
type DateFilter = "Date" | "Dec 22" | "Dec 21" | "Dec 20";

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
  const [dateFilter, setDateFilter] = useState<DateFilter>("Date");
  const [openMenu, setOpenMenu] = useState<"type" | "currency" | "date" | null>(null);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.transactions.filter((t) => {
      if (typeFilter === "Card" && t.kind !== "card") return false;
      if (typeFilter === "Deposit" && t.kind !== "deposit") return false;
      if (currencyFilter !== "All currencies" && t.currency !== currencyFilter)
        return false;
      if (dateFilter !== "Date" && !t.timestamp.startsWith(`2026-12-${dateFilter.slice(-2)}`))
        return false;
      return true;
    });
  }, [data, typeFilter, currencyFilter, dateFilter]);

  const groups = useMemo(() => groupByDay(filtered), [filtered]);

  if (!data) return null;

  /* Export the FILTERED list as a real CSV file, like the app's statement. */
  const exportCsv = () => {
    const header = "Date,Time,Description,Card,Amount,Currency,Status\n";
    const rows = filtered
      .map((t) =>
        [
          t.timestamp.slice(0, 10),
          fmtShortTime(t.timestamp),
          `"${t.merchant}"`,
          t.cardLast4 ? `"•• ${t.cardLast4}"` : "",
          t.amount.toFixed(2),
          t.currency,
          t.status,
        ].join(",")
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const suffix = dateFilter === "Date" ? "all" : dateFilter.replace(" ", "").toLowerCase();
    const a = document.createElement("a");
    a.href = url;
    a.download = `redotpay-statement-${suffix}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Statement exported", "success");
  };

  /* Header + filter chips stay fixed; the list scrolls beneath them with
     its own pull-to-refresh — in the original the P mark appears exactly
     between the chips row and the first day group while loading. */
  return (
    <div className="rdp-screen-in rdp-page flex h-full flex-col overflow-hidden">
      <ScreenHeader
        title="Transactions"
        actions={
          <HeaderAction label="Export" onClick={exportCsv}>
            <Download className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.8} />
          </HeaderAction>
        }
      />

      {/* Filter chips — 33px tall, #CACACA text (pixel-matched).
          Each opens a real dropdown menu now. */}
      <div className="relative flex shrink-0 gap-[13px] px-4 pb-2 pt-3">
        <FilterChip
          label={typeFilter}
          active={typeFilter !== "All Types"}
          onClick={() => setOpenMenu(openMenu === "type" ? null : "type")}
        />
        <FilterChip
          label={currencyFilter}
          active={currencyFilter !== "All currencies"}
          onClick={() => setOpenMenu(openMenu === "currency" ? null : "currency")}
        />
        <FilterChip
          label={dateFilter}
          active={dateFilter !== "Date"}
          icon={<CalendarDays className="h-[13px] w-[13px]" strokeWidth={2} />}
          onClick={() => setOpenMenu(openMenu === "date" ? null : "date")}
        />

        {/* Dropdown menus */}
        {openMenu && (
          <>
            <button
              aria-label="Close menu"
              onClick={() => setOpenMenu(null)}
              className="fixed inset-0 z-[40]"
            />
            <div className="rdp-page absolute left-4 right-4 top-[54px] z-[41] rounded-2xl border border-[var(--rdp-border)] py-1.5 shadow-xl">
              {openMenu === "type" &&
                (["All Types", "Card", "Deposit"] as TypeFilter[]).map((o) => (
                  <MenuItem
                    key={o}
                    label={o}
                    selected={typeFilter === o}
                    onClick={() => {
                      setTypeFilter(o);
                      setOpenMenu(null);
                    }}
                  />
                ))}
              {openMenu === "currency" &&
                (["All currencies", "AED", "EUR"] as CurrencyFilter[]).map((o) => (
                  <MenuItem
                    key={o}
                    label={o}
                    selected={currencyFilter === o}
                    onClick={() => {
                      setCurrencyFilter(o);
                      setOpenMenu(null);
                    }}
                  />
                ))}
              {openMenu === "date" &&
                (["Date", "Dec 22", "Dec 21", "Dec 20"] as DateFilter[]).map((o) => (
                  <MenuItem
                    key={o}
                    label={o === "Date" ? "All dates" : o}
                    selected={dateFilter === o}
                    onClick={() => {
                      setDateFilter(o);
                      setOpenMenu(null);
                    }}
                  />
                ))}
            </div>
          </>
        )}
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
                      tx.kind === "deposit"
                        ? "deposit-detail"
                        : tx.kind === "crypto"
                          ? "crypto-detail"
                          : "tx-detail",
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

function FilterChip({
  label,
  onClick,
  active,
  icon,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="flex h-[33px] shrink-0 items-center gap-1.5 rounded-full bg-[var(--rdp-surface)] px-[17px] active:opacity-70"
      aria-haspopup="menu"
      aria-expanded={false}
    >
      {icon}
      <span
        className={cn(
          "whitespace-nowrap text-[13px] font-normal",
          active ? "text-[var(--rdp-text)]" : "text-[var(--rdp-seg-idle)]"
        )}
      >
        {label}
      </span>
    </button>
  );
}

function MenuItem({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      role="menuitemradio"
      aria-checked={selected}
      className="flex w-full items-center justify-between px-4 py-3 text-left active:opacity-70"
    >
      <span
        className={cn(
          "text-[14.5px]",
          selected ? "font-semibold text-[var(--rdp-text)]" : "text-[var(--rdp-text-2)]"
        )}
      >
        {label}
      </span>
      {selected && <Check className="h-4 w-4 text-[#009393]" strokeWidth={2.4} />}
    </button>
  );
}

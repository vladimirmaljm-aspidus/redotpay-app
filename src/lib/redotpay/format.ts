/* ============================================================
   RedotPay — formatting helpers
   ============================================================ */

/** "336.51" — plain decimal string used for the hero balance. */
export function fmtBalance(n: number): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** "-300.00" / "+18,000.00" — transaction amounts. */
export function fmtAmount(n: number): string {
  const sign = n < 0 ? "-" : "+";
  return (
    sign +
    Math.abs(n).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

/** "83.5169" — USDT amounts keep 4 decimals. */
export function fmtUsdt(n: number): string {
  const sign = n < 0 ? "-" : "";
  return (
    sign +
    Math.abs(n).toLocaleString("en-US", {
      minimumFractionDigits: 4,
      maximumFractionDigits: 4,
    })
  );
}

/** "2026-12-22 12:53:16" from an ISO-ish local string. */
export function fmtFullTime(ts: string): string {
  const d = new Date(ts.replace(" ", "T"));
  const p = (v: number) => String(v).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(
    d.getHours()
  )}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

/** "12:53:16" — short time for transaction rows. */
export function fmtShortTime(ts: string): string {
  const d = new Date(ts.replace(" ", "T"));
  const p = (v: number) => String(v).padStart(2, "0");
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

/** "Tue, Dec 22" — date group headers. */
export function fmtDayGroup(ts: string): string {
  const d = new Date(ts.replace(" ", "T"));
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** Group transactions by day, newest first (generic — keeps the
    full Transaction type through grouping). */
export function groupByDay<T extends { id: string; timestamp: string }>(
  txs: T[]
): { day: string; items: T[] }[] {
  const groups: { day: string; items: T[] }[] = [];
  for (const tx of txs) {
    const day = fmtDayGroup(tx.timestamp);
    const last = groups[groups.length - 1];
    if (last && last.day === day) last.items.push(tx);
    else groups.push({ day, items: [tx] });
  }
  return groups;
}

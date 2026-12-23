"use client";

import { useMemo, useState } from "react";
import { Mail, Trash2, ChevronDown } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { ScreenHeader, HeaderAction } from "../ScreenHeader";
import { cn } from "@/lib/utils";
import type { NotifCategory } from "@/lib/redotpay/types";

type Filter = "All" | NotifCategory;

export function NotificationsScreen() {
  const data = useRdp((s) => s.data);
  const showToast = useRdp((s) => s.showToast);
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const items = useMemo(() => {
    if (!data) return [];
    return filter === "All"
      ? data.notifications
      : data.notifications.filter((n) => n.category === filter);
  }, [data, filter]);

  if (!data) return null;

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader
        title="Notifications"
        actions={
          <HeaderAction
            label="Clear all"
            onClick={() => showToast("Notifications cleared")}
          >
            <Trash2 className="h-[16px] w-[16px] text-[var(--rdp-text)]" strokeWidth={1.8} />
          </HeaderAction>
        }
      />

      {/* Filter chips */}
      <div className="flex gap-2.5 px-4 pb-2 pt-3">
        {(["All", "Transaction", "System"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "h-9 rounded-full px-4 text-[13px] font-semibold transition-colors",
              filter === f ? "rdp-chip-active" : "bg-[var(--rdp-surface)] text-[var(--rdp-text)]"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex-1 px-4 pb-32">
        {items.map((n) => {
          const open = expanded === n.id;
          const isTxBody = n.body.includes(" · ");
          const [txLine1, txLine2] = isTxBody ? n.body.split(" · ") : [null, null];
          const truncated = n.body.length > 90 && !open;
          return (
            <div
              key={n.id}
              className="flex gap-3 border-b border-[var(--rdp-border)] py-4"
            >
              <span className="rdp-circle flex h-[42px] w-[42px] shrink-0 items-center justify-center">
                <Mail className="h-[18px] w-[18px] text-[var(--rdp-text)]" strokeWidth={1.7} />
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-[14.5px] font-semibold leading-snug",
                    n.read ? "text-[var(--rdp-text-2)]" : "text-[var(--rdp-text)]"
                  )}
                >
                  {n.title}
                </p>
                {isTxBody ? (
                  <div className="mt-1">
                    <p
                      className={cn(
                        "text-[13px] leading-relaxed",
                        n.read ? "text-[var(--rdp-text-3)]" : "text-[var(--rdp-text-2)]"
                      )}
                    >
                      {txLine1}
                    </p>
                    <p
                      className={cn(
                        "text-[13px] leading-relaxed",
                        n.read ? "text-[var(--rdp-text-3)]" : "text-[var(--rdp-text-2)]"
                      )}
                    >
                      {txLine2}
                    </p>
                  </div>
                ) : (
                  <p
                    className={cn(
                      "mt-1 text-[13px] leading-relaxed",
                      n.read ? "text-[var(--rdp-text-3)]" : "text-[var(--rdp-text-2)]"
                    )}
                  >
                    {truncated ? n.body.slice(0, 88) + "…" : n.body}
                  </p>
                )}
                {/* Footer: time left, Expand right */}
                <div className="mt-1.5 flex items-center justify-between">
                  <span
                    className={cn(
                      "text-[11.5px]",
                      n.read ? "text-[var(--rdp-text-3)]" : "text-[var(--rdp-text-2)]"
                    )}
                  >
                    {n.time}
                  </span>
                  {n.body.length > 90 && (
                    <button
                      onClick={() => setExpanded(open ? null : n.id)}
                      className="flex items-center gap-1 text-[12.5px] font-medium text-[var(--rdp-text-2)] active:opacity-70"
                    >
                      {open ? "Collapse" : "Expand"}
                      <ChevronDown
                        className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
                        strokeWidth={2}
                      />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {items.length === 0 && (
          <p className="py-16 text-center text-[14px] text-[var(--rdp-text-2)]">
            No notifications
          </p>
        )}
      </div>
    </div>
  );
}

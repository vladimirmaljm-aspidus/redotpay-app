"use client";

import { useMemo, useState } from "react";
import { Mail, Trash2, ChevronDown, ListFilter, CheckCheck } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { ScreenHeader } from "../ScreenHeader";
import { cn } from "@/lib/utils";
import type { NotifCategory } from "@/lib/redotpay/types";

type Filter = "All" | NotifCategory;

export function NotificationsScreen() {
  const data = useRdp((s) => s.data);
  const showToast = useRdp((s) => s.showToast);
  const markNotifRead = useRdp((s) => s.markNotifRead);
  const markAllNotifsRead = useRdp((s) => s.markAllNotifsRead);
  const clearNotifs = useRdp((s) => s.clearNotifs);
  const readNotifs = useRdp((s) => s.readNotifs);
  const clearedNotifs = useRdp((s) => s.clearedNotifs);
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);

  const items = useMemo(() => {
    if (!data) return [];
    return data.notifications
      .filter((n) => !clearedNotifs.includes(n.id))
      .filter((n) => filter === "All" || n.category === filter);
  }, [data, filter, clearedNotifs]);

  const allIds = data?.notifications.map((n) => n.id) ?? [];
  const isRead = (id: string, base: boolean) => base || readNotifs.includes(id);

  if (!data) return null;

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader
        title="Notifications"
        actions={
          <div className="relative">
            <button
              onClick={() => setMenu(!menu)}
              aria-label="Notification options"
              aria-haspopup="menu"
              aria-expanded={menu}
              className="flex h-[30px] w-[30px] items-center justify-center rounded-full border-[1.5px] border-[var(--rdp-tx-sub)] active:opacity-70"
            >
              <ListFilter className="h-[15px] w-[15px] text-[var(--rdp-text)]" strokeWidth={1.7} />
            </button>
            {menu && (
              <>
                <button
                  aria-label="Close menu"
                  onClick={() => setMenu(false)}
                  className="fixed inset-0 z-[40]"
                />
                <div className="rdp-page absolute right-0 top-[38px] z-[41] w-[190px] rounded-2xl border border-[var(--rdp-border)] py-1.5 shadow-xl">
                  <button
                    onClick={() => {
                      markAllNotifsRead(allIds);
                      setMenu(false);
                      showToast("All marked as read", "success");
                    }}
                    className="flex w-full items-center gap-2.5 px-4 py-3 text-left active:opacity-70"
                  >
                    <CheckCheck className="h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
                    <span className="text-[14px] text-[var(--rdp-text)]">Mark all read</span>
                  </button>
                  <button
                    onClick={() => {
                      clearNotifs(allIds);
                      setMenu(false);
                      showToast("Notifications cleared", "success");
                    }}
                    className="flex w-full items-center gap-2.5 px-4 py-3 text-left active:opacity-70"
                  >
                    <Trash2 className="h-4 w-4 text-[#EB0028]" strokeWidth={2} />
                    <span className="text-[14px] text-[#EB0028]">Clear all</span>
                  </button>
                </div>
              </>
            )}
          </div>
        }
      />

      {/* Filter pills — pixel-matched: 31px tall, selected #F1F3F6
           with black text, unselected #2E2E31 with white text */}
      <div className="flex gap-[13px] px-4 pb-2 pt-3">
        {(["All", "Transaction", "System"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "flex h-[31px] shrink-0 items-center rounded-full px-[17px] text-[13px] transition-colors active:opacity-70",
              filter === f
                ? "bg-[var(--rdp-chip-active-bg)] font-semibold text-[var(--rdp-chip-active-fg)]"
                : "bg-[var(--rdp-surface)] font-normal text-[var(--rdp-text)]"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List — solid #232324 hairlines between rows (pixel-matched).
          Tapping an item marks it read, like the real app. */}
      <div className="flex-1 px-4 pb-32">
        {items.map((n) => {
          const open = expanded === n.id;
          const read = isRead(n.id, n.read);
          const isTxBody = n.body.includes(" · ");
          const [txLine1, txLine2] = isTxBody ? n.body.split(" · ") : [null, null];
          const truncated = n.body.length > 90 && !open;
          return (
            <button
              key={n.id}
              onClick={() => !read && markNotifRead(n.id)}
              className="flex w-full gap-[14px] border-b border-[var(--rdp-divider-solid)] py-[15px] text-left"
            >
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[var(--rdp-tx-circle)]">
                <Mail className="h-[19px] w-[19px] text-[var(--rdp-text)]" strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-[14.5px] font-semibold leading-snug",
                    read ? "text-[var(--rdp-text-2)]" : "text-[var(--rdp-text)]"
                  )}
                >
                  {n.title}
                </p>
                {isTxBody ? (
                  <span className="mt-1 block">
                    <p
                      className={cn(
                        "text-[13px] leading-relaxed",
                        read ? "text-[var(--rdp-text-3)]" : "text-[var(--rdp-text-2)]"
                      )}
                    >
                      {txLine1}
                    </p>
                    <p
                      className={cn(
                        "text-[13px] leading-relaxed",
                        read ? "text-[var(--rdp-text-3)]" : "text-[var(--rdp-text-2)]"
                      )}
                    >
                      {txLine2}
                    </p>
                  </span>
                ) : (
                  <p
                    className={cn(
                      "mt-1 text-[13px] leading-relaxed",
                      read ? "text-[var(--rdp-text-3)]" : "text-[var(--rdp-text-2)]"
                    )}
                  >
                    {truncated ? n.body.slice(0, 88) + "…" : n.body}
                  </p>
                )}
                {/* Footer: time left, Expand right */}
                <span className="mt-1.5 flex items-center justify-between">
                  <span
                    className={cn(
                      "text-[11.5px]",
                      read ? "text-[var(--rdp-text-3)]" : "text-[var(--rdp-text-2)]"
                    )}
                  >
                    {n.time}
                  </span>
                  {n.body.length > 90 && (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpanded(open ? null : n.id);
                      }}
                      className="flex items-center gap-1 text-[12.5px] font-medium text-[var(--rdp-text-2)] active:opacity-70"
                    >
                      {open ? "Collapse" : "Expand"}
                      <ChevronDown
                        className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")}
                        strokeWidth={2}
                      />
                    </span>
                  )}
                </span>
              </span>
            </button>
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

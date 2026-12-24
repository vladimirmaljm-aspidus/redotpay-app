"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronRight, Clock, Copy, Ticket as TicketIcon } from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { ScreenHeader } from "../ScreenHeader";
import { cn } from "@/lib/utils";
import type { Ticket } from "@/lib/redotpay/types";

/* ============================================================
   Support tickets — 1:1 with the real app (IMG_7071-78).

   • Tickets list: underline "To-do (0) / History" tabs, flat cards
     split by full-width hairlines, Status badges (orange pill for
     Under review, mint for Approved), copyable Ticket IDs.
   • Ticket detail: 71px status circle (yellow clock #FFD000 /
     teal check #00BE98), centered bold title, divider,
     "Ticket information" rows, optional "Track progress" CTA.
   • Ticket status: chat thread — RedotPay bot (red P avatar) on
     the left, user on the right, gray timestamps, Continue pills.
   ============================================================ */

/* ---------------- shared bits ---------------- */

function StatusBadge({ status }: { status: Ticket["status"] }) {
  const approved = status === "Approved";
  return (
    <span
      className={cn(
        "rounded-full px-[7px] py-[2.5px] text-[11.5px] font-medium leading-[15px]",
        approved
          ? "bg-[color-mix(in_srgb,var(--rdp-green)_14%,transparent)] text-[var(--rdp-green)]"
          : "bg-[color-mix(in_srgb,var(--rdp-orange)_16%,transparent)] text-[var(--rdp-orange)]"
      )}
    >
      {status}
    </span>
  );
}

function LabelRow({
  label,
  value,
  onCopy,
}: {
  label: string;
  value: string;
  onCopy?: () => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="shrink-0 text-[13px] text-[var(--rdp-text-2)]">{label}</span>
      <span className="ml-auto flex min-w-0 items-center gap-1.5 text-right">
        <span className="truncate text-[13px] text-[var(--rdp-text)]">{value}</span>
        {onCopy && (
          <button
            onClick={onCopy}
            aria-label={`Copy ${label}`}
            className="shrink-0 active:opacity-60"
          >
            <Copy className="h-[14px] w-[14px] text-[var(--rdp-text)]" strokeWidth={1.8} />
          </button>
        )}
      </span>
    </div>
  );
}

/* ---------------- 1) Tickets list (IMG_7071) ---------------- */

export function TicketsScreen() {
  const data = useRdp((s) => s.data);
  const openTicket = useRdp((s) => s.openTicket);
  const copy = useRdp((s) => s.copy);
  const [tab, setTab] = useState<"todo" | "history">("history");

  const tickets = data?.tickets ?? [];
  /* "To-do" = tickets whose thread is waiting for the user's response
     (last message is a bot CTA). None in the reference data → To-do (0),
     exactly like the real app. */
  const todo = tickets.filter((t) => t.thread?.at(-1)?.action);
  const history = tickets;

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="Tickets" />

      {/* Underline tabs (pixel-measured: 2px bar, full label width,
         sitting directly ON the hairline; label gap 23px; 14px between
         label bottom and the bar) */}
      <div className="px-4">
        <div role="tablist" className="flex gap-[23px]">
          {(
            [
              ["todo", `To-do (${todo.length})`],
              ["history", "History"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className="flex flex-col items-stretch"
            >
              <span
                className={cn(
                  "pb-[14px] text-[15.5px] leading-[20px]",
                  tab === id
                    ? "font-semibold text-[var(--rdp-text)]"
                    : "font-normal text-[var(--rdp-text-2)]"
                )}
              >
                {label}
              </span>
              <span
                aria-hidden
                className={cn(
                  "h-[2px]",
                  tab === id ? "bg-[var(--rdp-text)]" : "bg-transparent"
                )}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="h-px bg-[var(--rdp-divider-solid)]" />

      {/* Flat card list — hairline-separated sections. Card is a div
          (not a button) so the copy affordance inside can be a button. */}
      <div className="flex-1">
        {(tab === "todo" ? todo : history).map((t) => (
          <div
            key={t.id}
            role="button"
            tabIndex={0}
            onClick={() => openTicket(t, "ticket-detail")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ")
                openTicket(t, "ticket-detail");
            }}
            className="block w-full cursor-pointer border-b border-[var(--rdp-divider-solid)] px-4 py-[25px] text-left active:bg-[var(--rdp-divider)]"
          >
            <div className="flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate text-[15.5px] font-medium leading-[20px] text-[var(--rdp-text)]">
                {t.title}
              </span>
              <ChevronRight
                className="h-[18px] w-[18px] shrink-0 text-[var(--rdp-text-2)]"
                strokeWidth={2}
              />
            </div>
            <div className="mt-[9px] flex flex-col gap-[8px]">
              <div className="flex items-center">
                <span className="text-[13px] text-[var(--rdp-text-2)]">Status</span>
                <span className="ml-auto">
                  <StatusBadge status={t.status} />
                </span>
              </div>
              <LabelRow label="Creation time" value={t.created} />
              <LabelRow
                label="Ticket ID"
                value={t.ticketId}
                onCopy={() => copy(t.ticketId, "Ticket ID")}
              />
            </div>
          </div>
        ))}
        {tab === "todo" && todo.length === 0 && (
          <div className="flex flex-col items-center gap-3 pt-24">
            <TicketIcon
              className="h-9 w-9 text-[var(--rdp-text-3)]"
              strokeWidth={1.5}
            />
            <p className="text-[14px] text-[var(--rdp-text-2)]">No to-do tickets</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- 2) Ticket detail (IMG_7072/73/75) ---------------- */

export function TicketDetailScreen() {
  const t = useRdp((s) => s.activeTicket);
  const openTicket = useRdp((s) => s.openTicket);
  if (!t) return null;

  const approved = t.status === "Approved";

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="" />

      <div className="flex flex-1 flex-col px-6 pb-10">
        {/* 71px status circle (pixel-measured); circle→title gap 32px,
           title→divider 29px, divider→header 31px, rows 38px apart */}
        <section className="flex flex-col items-center pt-[26px]">
          <span
            className={cn(
              "flex h-[71px] w-[71px] items-center justify-center rounded-full",
              approved ? "bg-[#00BE98]" : "bg-[#FFD000]"
            )}
          >
            {approved ? (
              <Check className="h-[33px] w-[33px] text-white" strokeWidth={3.2} />
            ) : (
              <Clock className="h-[33px] w-[33px] text-white" strokeWidth={2.4} />
            )}
          </span>
          <h1 className="mt-[32px] text-[27px] font-bold leading-8 tracking-tight text-[var(--rdp-text)]">
            {t.status}
          </h1>
        </section>

        <div className="mt-[29px] h-px bg-[var(--rdp-divider-solid)]" />

        {/* Ticket information */}
        <h2 className="mt-[31px] text-[16.5px] font-semibold text-[var(--rdp-text)]">
          Ticket information
        </h2>
        <div className="mt-[20px] flex flex-col gap-[19px]">
          <InfoRow label="Type" value={t.type} />
          <InfoRow label="Created" value={t.createdFull} />
          <InfoRow label="Ticket ID" value={t.ticketId} />
        </div>

        {/* Track progress — only for tickets with a status thread
            (17px side margins, 49px tall — pixel-measured) */}
        {t.thread && t.thread.length > 0 && (
          <button
            onClick={() => openTicket(t, "ticket-status")}
            className="-mx-[7px] mt-auto h-[49px] w-full rounded-full bg-[var(--rdp-btn-primary-bg)] text-[15px] font-semibold text-[var(--rdp-btn-primary-fg)] active:opacity-85"
            style={{ marginBottom: "43px" }}
          >
            Track progress
          </button>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="shrink-0 text-[13.5px] text-[var(--rdp-text-2)]">{label}</span>
      <span className="ml-auto truncate text-[13.5px] text-[var(--rdp-text)]">{value}</span>
    </div>
  );
}

/* ---------------- 3) Ticket status chat (IMG_7074/76-78) ---------------- */

export function TicketStatusScreen() {
  const t = useRdp((s) => s.activeTicket);
  const showToast = useRdp((s) => s.showToast);
  const endRef = useRef<HTMLDivElement>(null);

  /* Chat opens scrolled to the latest message. */
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      endRef.current?.scrollIntoView({ block: "end" })
    );
    return () => cancelAnimationFrame(id);
  }, [t?.id]);

  if (!t) return null;
  const thread = t.thread ?? [];

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      <ScreenHeader title="Status" />

      <div className="flex-1 px-4 pb-16 pt-3">
        <div className="flex flex-col gap-[24px]">
          {thread.map((m, i) => (
            <div key={i} className={cn("flex gap-[10px]", m.from === "user" && "flex-row-reverse")}>
              {/* Avatar: red circle with the white P mark (bot) /
                  gray-blue circle with a filled person (user) — 32px,
                  pixel-measured from the real app */}
              <span
                className={cn(
                  "relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full",
                  m.from === "bot" ? "bg-[#EB0028]" : "bg-[#A7ACB9]"
                )}
              >
                {m.from === "bot" ? (
                  <>
                    <img
                      src="/brand/p-mark.png"
                      alt="RedotPay"
                      draggable={false}
                      className="absolute inset-0 h-full w-full select-none object-cover"
                    />
                    {/* subtle gloss like the real logo mark */}
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20"
                    />
                  </>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden>
                    <circle cx="12" cy="8.2" r="3.6" fill="#3A3A3C" />
                    <path d="M4.5 20.4c.7-3.9 3.8-6.2 7.5-6.2s6.8 2.3 7.5 6.2c.1.7-.4 1.3-1.1 1.3H5.6c-.7 0-1.2-.6-1.1-1.3Z" fill="#3A3A3C" />
                  </svg>
                )}
              </span>

              <div className={cn("flex max-w-[76%] flex-col", m.from === "user" && "items-end")}>
                <div className="rounded-[8px] bg-[var(--rdp-bubble,var(--rdp-surface-2))] px-[14px] py-[11px]">
                  <p className="whitespace-pre-wrap text-[14px] leading-[20px] text-[var(--rdp-text)]">
                    {m.text}
                  </p>
                  {m.action && (
                    <button
                      onClick={() => showToast(`${m.action} — continue your request`)}
                      className="ml-auto mr-[-1px] mt-[12px] block rounded-full bg-white px-[20px] py-[6px] text-[13px] font-medium text-[#0a0a0a] active:opacity-80"
                    >
                      {m.action}
                    </button>
                  )}
                </div>
                <span
                  className={cn(
                    "mt-[7px] px-1 text-[12px] text-[var(--rdp-text-2)]",
                    m.from === "user" && "text-right"
                  )}
                >
                  {m.time}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div ref={endRef} className="h-1" />
      </div>
    </div>
  );
}

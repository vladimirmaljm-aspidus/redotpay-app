"use client";

import { create } from "zustand";
import type {
  AssetToken,
  BootstrapPayload,
  FiatCode,
  Recipient,
  ScreenId,
  TabId,
  Ticket,
  Transaction,
} from "./types";

interface RdpState {
  /** true until the first /api/data fetch resolves. */
  loading: boolean;
  data: BootstrapPayload | null;
  /** Passcode lock: false until the correct passcode is entered. */
  unlocked: boolean;
  /** Active bottom-nav tab. */
  tab: TabId;
  /** Stacked screen rendered over the tab (null = none). */
  screen: ScreenId | null;
  /** Transaction opened on the detail screens. */
  activeTx: Transaction | null;
  /** Asset opened on the asset-detail screen. */
  activeAsset: AssetToken | null;
  /** Ticket opened on the ticket-detail / ticket-status screens. */
  activeTicket: Ticket | null;
  /** Home balance visibility toggle. */
  hideBalance: boolean;
  /** Cards tab: full card-number reveal state. */
  cardRevealed: boolean;
  /** Card freeze — null = use the value from data. */
  cardFrozen: boolean | null;
  /** Card color override — null = use data value. */
  cardColor: string | null;
  /** Spending limits (AED) set in the Limit sheet. */
  cardLimits: { single: number; daily: number };
  /** Card usage toggles set in the Settings sheet. */
  cardToggles: { online: boolean; contactless: boolean; atm: boolean };
  /** Recipients added this session (client-side only). */
  localRecipients: Recipient[];
  /** Notification ids marked read this session. */
  readNotifs: string[];
  /** Cleared notification ids this session. */
  clearedNotifs: string[];
  /** Display currency for the Home total (AED default, like the app). */
  homeCurrency: FiatCode;
  /** Toast message (auto-clears). */
  toast: { msg: string; tone: "info" | "success" | "error" } | null;

  bootstrap: () => Promise<void>;
  /** Re-fetch /api/data for pull-to-refresh (keeps local UI state). */
  refresh: () => Promise<void>;
  setTab: (t: TabId) => void;
  openScreen: (s: ScreenId, tx?: Transaction) => void;
  closeScreen: () => void;
  openAsset: (a: AssetToken) => void;
  openTicket: (t: Ticket, screen?: "ticket-detail" | "ticket-status") => void;
  toggleHideBalance: () => void;
  setCardRevealed: (v: boolean) => void;
  setCardFrozen: (v: boolean | null) => void;
  setCardColor: (v: string | null) => void;
  setCardLimits: (l: { single: number; daily: number }) => void;
  setCardToggles: (t: { online: boolean; contactless: boolean; atm: boolean }) => void;
  addLocalRecipient: (name: string) => void;
  markNotifRead: (id: string) => void;
  markAllNotifsRead: (ids: string[]) => void;
  clearNotifs: (ids: string[]) => void;
  setHomeCurrency: (c: FiatCode) => void;
  /** Copy to clipboard with a toast — used by every copy icon. */
  copy: (value: string, label?: string) => void;
  /** Correct passcode entered — unlocks the app for this session. */
  unlock: () => void;
  showToast: (msg: string, tone?: "info" | "success" | "error") => void;
  clearToast: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;

/** Old-browser clipboard fallback via a hidden textarea. */
function fallbackCopy(value: string, done: () => void) {
  try {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    done();
  } catch {
    /* clipboard unavailable */
  }
}

export const useRdp = create<RdpState>((set, get) => ({
  loading: true,
  data: null,
  unlocked: false,
  tab: "home",
  screen: null,
  activeTx: null,
  activeAsset: null,
  activeTicket: null,
  hideBalance: false,
  cardRevealed: false,
  cardFrozen: null,
  cardColor: null,
  cardLimits: { single: 5000, daily: 10000 },
  cardToggles: { online: true, contactless: true, atm: false },
  localRecipients: [],
  readNotifs: [],
  clearedNotifs: [],
  homeCurrency: "AED",
  toast: null,

  bootstrap: async () => {
    try {
      const res = await fetch(`/api/data?_=${Date.now()}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("data_failed");
      const data = (await res.json()) as BootstrapPayload;
      set({ data, loading: false, hideBalance: data.profile.hideBalance });
    } catch {
      // Keep the app usable even if the fetch fails — retry silently.
      setTimeout(() => {
        if (get().loading) get().bootstrap();
      }, 1500);
    }
  },

  refresh: async () => {
    const res = await fetch(`/api/data?_=${Date.now()}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("refresh_failed");
    const data = (await res.json()) as BootstrapPayload;
    // keep the user's local toggles (hidden balance etc.) — only data swaps
    set({ data });
  },

  setTab: (t) =>
    set({ tab: t, screen: null, activeTx: null, activeAsset: null, activeTicket: null }),
  openScreen: (s, tx) => set({ screen: s, activeTx: tx ?? null }),
  closeScreen: () =>
    set({ screen: null, activeTx: null, activeAsset: null, activeTicket: null }),
  openAsset: (a) => set({ screen: "asset-detail", activeAsset: a, activeTx: null }),
  openTicket: (t, screen = "ticket-detail") =>
    set({ screen, activeTicket: t, activeTx: null, activeAsset: null }),
  toggleHideBalance: () => set({ hideBalance: !get().hideBalance }),
  setCardRevealed: (v) => set({ cardRevealed: v }),
  setCardFrozen: (v) => set({ cardFrozen: v }),
  setCardColor: (v) => set({ cardColor: v }),
  setCardLimits: (l) => set({ cardLimits: l }),
  setCardToggles: (t) => set({ cardToggles: t }),
  addLocalRecipient: (name) =>
    set({
      localRecipients: [
        ...get().localRecipients,
        {
          id: `rcp-local-${Date.now()}`,
          name,
          avatar: "/brand/avatar-bear-real.png",
        },
      ],
    }),
  markNotifRead: (id) =>
    set({ readNotifs: [...new Set([...get().readNotifs, id])] }),
  markAllNotifsRead: (ids) => set({ readNotifs: [...new Set(ids)] }),
  clearNotifs: (ids) => set({ clearedNotifs: ids }),
  setHomeCurrency: (c) => set({ homeCurrency: c }),
  copy: (value, label = "Copied") => {
    const done = () =>
      get().showToast(label === "Copied" ? "Copied" : `${label} copied`, "info");
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(value)
        .then(done)
        .catch(() => fallbackCopy(value, done));
    } else {
      fallbackCopy(value, done);
    }
  },
  unlock: () => {
    try {
      sessionStorage.setItem("rdp-unlocked", "1");
    } catch {
      /* private mode — lock simply resets on reload */
    }
    set({ unlocked: true });
  },

  showToast: (msg, tone = "info") => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ toast: { msg, tone } });
    toastTimer = setTimeout(() => set({ toast: null }), 2600);
  },
  clearToast: () => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ toast: null });
  },
}));

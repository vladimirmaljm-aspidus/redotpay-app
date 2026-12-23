"use client";

import { create } from "zustand";
import type {
  BootstrapPayload,
  ScreenId,
  TabId,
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
  /** Home balance visibility toggle. */
  hideBalance: boolean;
  /** Cards tab: full card-number reveal state. */
  cardRevealed: boolean;
  /** Toast message (auto-clears). */
  toast: { msg: string; tone: "info" | "success" | "error" } | null;

  bootstrap: () => Promise<void>;
  /** Re-fetch /api/data for pull-to-refresh (keeps local UI state). */
  refresh: () => Promise<void>;
  setTab: (t: TabId) => void;
  openScreen: (s: ScreenId, tx?: Transaction) => void;
  closeScreen: () => void;
  toggleHideBalance: () => void;
  setCardRevealed: (v: boolean) => void;
  /** Correct passcode entered — unlocks the app for this session. */
  unlock: () => void;
  showToast: (msg: string, tone?: "info" | "success" | "error") => void;
  clearToast: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export const useRdp = create<RdpState>((set, get) => ({
  loading: true,
  data: null,
  unlocked: false,
  tab: "home",
  screen: null,
  activeTx: null,
  hideBalance: false,
  cardRevealed: false,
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

  setTab: (t) => set({ tab: t, screen: null, activeTx: null }),
  openScreen: (s, tx) => set({ screen: s, activeTx: tx ?? null }),
  closeScreen: () => set({ screen: null, activeTx: null }),
  toggleHideBalance: () => set({ hideBalance: !get().hideBalance }),
  setCardRevealed: (v) => set({ cardRevealed: v }),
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

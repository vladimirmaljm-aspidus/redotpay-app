"use client";

import { useEffect, useState } from "react";
import { useRdp } from "@/lib/redotpay/store";
import { BottomNav } from "./BottomNav";
import { HomeScreen } from "./screens/HomeScreen";
import { CardsScreen } from "./screens/CardsScreen";
import { TransactionsScreen } from "./screens/TransactionsScreen";
import { TxDetailScreen } from "./screens/TxDetailScreen";
import { DepositDetailScreen } from "./screens/DepositDetailScreen";
import { NotificationsScreen } from "./screens/NotificationsScreen";
import { UnderReviewScreen } from "./screens/UnderReviewScreen";
import {
  SendScreen,
  ReceiveScreen,
  ScanScreen,
  MoreScreen,
  DepositScreen,
} from "./screens/SmallScreens";
import {
  RecipientsScreen,
  AssetsScreen,
  TradeScreen,
} from "./screens/TabScreens";
import { cn } from "@/lib/utils";

/** Root client shell: splash → tabs + stacked screens. */
export function RedotPayApp() {
  const loading = useRdp((s) => s.loading);
  const bootstrap = useRdp((s) => s.bootstrap);
  const tab = useRdp((s) => s.tab);
  const screen = useRdp((s) => s.screen);
  const toast = useRdp((s) => s.toast);
  const clearToast = useRdp((s) => s.clearToast);
  const [splash, setSplash] = useState(true);

  // Fetch data on mount.
  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  // Splash for ~1.4s on first load.
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed inset-0 flex justify-center overflow-hidden bg-black">
      <div className="relative h-full w-full max-w-[430px] bg-black text-white">
        {/* Tab content */}
        {!splash && (
          <main className="hide-scrollbar h-full overflow-y-auto">
            {tab === "home" && <HomeScreen />}
            {tab === "cards" && <CardsScreen />}
            {tab === "recipients" && <RecipientsScreen />}
            {tab === "assets" && <AssetsScreen />}
            {tab === "trade" && <TradeScreen />}
          </main>
        )}

        {/* Floating bottom nav (hidden on stacked screens) */}
        {!splash && !screen && <BottomNav />}

        {/* Stacked screen layer */}
        {screen && (
          <div className="absolute inset-0 z-50 overflow-y-auto bg-black">
            {screen === "transactions" && <TransactionsScreen />}
            {screen === "tx-detail" && <TxDetailScreen />}
            {screen === "deposit-detail" && <DepositDetailScreen />}
            {screen === "notifications" && <NotificationsScreen />}
            {screen === "under-review" && <UnderReviewScreen />}
            {screen === "send" && <SendScreen />}
            {screen === "receive" && <ReceiveScreen />}
            {screen === "scan" && <ScanScreen />}
            {screen === "more" && <MoreScreen />}
            {screen === "deposit" && <DepositScreen />}
          </div>
        )}

        {/* Splash */}
        {splash && <Splash />}

        {/* Toast */}
        {toast && (
          <button
            onClick={clearToast}
            className={cn(
              "fixed bottom-24 left-1/2 z-[80] max-w-[85%] -translate-x-1/2 rounded-full px-5 py-3 text-center text-[13.5px] font-medium shadow-xl",
              toast.tone === "success"
                ? "bg-[#34C759] text-white"
                : toast.tone === "error"
                  ? "bg-[#EB0028] text-white"
                  : "bg-[#2A2A2C] text-white"
            )}
          >
            {toast.msg}
          </button>
        )}
      </div>
    </div>
  );
}

/** Splash — red RedotPay logo centered on black (1:1 with reference). */
function Splash() {
  return (
    <div className="absolute inset-0 z-[90] flex items-center justify-center bg-black">
      <img
        src="/brand/redotpay-logo.png"
        alt="RedotPay"
        className="h-[52px] w-auto select-none"
        draggable={false}
      />
    </div>
  );
}

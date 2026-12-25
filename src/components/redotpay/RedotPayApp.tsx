"use client";

import { useEffect, useState } from "react";
import { useRdp } from "@/lib/redotpay/store";
import { BottomNav } from "./BottomNav";
import { HomeScreen } from "./screens/HomeScreen";
import { CardsScreen } from "./screens/CardsScreen";
import { TransactionsScreen } from "./screens/TransactionsScreen";
import { TxDetailScreen } from "./screens/TxDetailScreen";
import { DepositDetailScreen } from "./screens/DepositDetailScreen";
import { CryptoDetailScreen } from "./screens/CryptoDetailScreen";
import { NotificationsScreen } from "./screens/NotificationsScreen";
import { UnderReviewScreen } from "./screens/UnderReviewScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { PasscodeScreen } from "./screens/PasscodeScreen";
import {
  TicketsScreen,
  TicketDetailScreen,
  TicketStatusScreen,
} from "./screens/TicketsScreens";
import { PullToRefresh } from "./ui/PullToRefresh";
import {
  SendScreen,
  ReceiveScreen,
  ScanScreen,
  MoreScreen,
  DepositScreen,
  InviteScreen,
  BankTransferScreen,
} from "./screens/SmallScreens";
import {
  RecipientsScreen,
  AssetsScreen,
  AssetDetailScreen,
  TradeScreen,
} from "./screens/TabScreens";
import { cn } from "@/lib/utils";

/** Root client shell: splash → tabs + stacked screens. */
export function RedotPayApp() {
  const loading = useRdp((s) => s.loading);
  const bootstrap = useRdp((s) => s.bootstrap);
  const refresh = useRdp((s) => s.refresh);
  const tab = useRdp((s) => s.tab);
  const screen = useRdp((s) => s.screen);
  const toast = useRdp((s) => s.toast);
  const clearToast = useRdp((s) => s.clearToast);
  const unlocked = useRdp((s) => s.unlocked);
  const [splash, setSplash] = useState(true);

  // Fetch data on mount.
  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  // Stay unlocked across reloads within the same browser session
  // (the lock re-arms when the PWA/tab is fully closed, like the
  // original app's biometric re-lock).
  useEffect(() => {
    try {
      if (sessionStorage.getItem("rdp-unlocked") === "1") {
        useRdp.setState({ unlocked: true });
      }
    } catch {
      /* storage unavailable — always ask for the passcode */
    }
  }, []);

  // Splash for ~1.4s on first load.
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="rdp-page fixed inset-0 flex justify-center overflow-hidden">
      <div className="rdp-page relative h-full w-full max-w-[430px]">
        {/* Tab content — pull down anywhere to refresh (P mark appears
            below the notch, above the tab content, like the original) */}
        {!splash && (
          <PullToRefresh className="h-full" safeTop onRefresh={refresh}>
            <main>
              {tab === "home" && <HomeScreen />}
              {tab === "cards" && <CardsScreen />}
              {tab === "recipients" && <RecipientsScreen />}
              {tab === "assets" && <AssetsScreen />}
              {tab === "trade" && <TradeScreen />}
            </main>
          </PullToRefresh>
        )}

        {/* Floating bottom nav (hidden on stacked screens) */}
        {!splash && !screen && <BottomNav />}

        {/* Stacked screen layer */}
        {screen && (
          <div className="rdp-page absolute inset-0 z-50 overflow-y-auto">
            {screen === "transactions" && <TransactionsScreen />}
            {screen === "tx-detail" && <TxDetailScreen />}
            {screen === "deposit-detail" && <DepositDetailScreen />}
            {screen === "crypto-detail" && <CryptoDetailScreen />}
            {screen === "notifications" && <NotificationsScreen />}
            {screen === "under-review" && <UnderReviewScreen />}
            {screen === "send" && <SendScreen />}
            {screen === "receive" && <ReceiveScreen />}
            {screen === "scan" && <ScanScreen />}
            {screen === "more" && <MoreScreen />}
            {screen === "deposit" && <DepositScreen />}
            {screen === "profile" && <ProfileScreen />}
            {screen === "invite" && <InviteScreen />}
            {screen === "asset-detail" && <AssetDetailScreen />}
            {screen === "bank-transfer" && <BankTransferScreen />}
            {screen === "tickets" && <TicketsScreen />}
            {screen === "ticket-detail" && <TicketDetailScreen />}
            {screen === "ticket-status" && <TicketStatusScreen />}
          </div>
        )}

        {/* Splash */}
        {splash && <Splash />}

        {/* Passcode lock — shown after the splash until unlocked */}
        {!splash && !unlocked && <PasscodeScreen />}

        {/* Toast */}
        {toast && (
          <button
            onClick={clearToast}
            className={cn(
              "fixed bottom-28 left-1/2 z-[80] max-w-[85%] -translate-x-1/2 rounded-full px-5 py-3 text-center text-[13.5px] font-medium shadow-xl",
              toast.tone === "success"
                ? "bg-[#34C759] text-white"
                : toast.tone === "error"
                  ? "bg-[#EB0028] text-white"
                  : "bg-[var(--rdp-surface-2)] text-[var(--rdp-text)]"
            )}
          >
            {toast.msg}
          </button>
        )}
      </div>
    </div>
  );
}

/** Splash — RedotPay logo centered: red on white (day) / white on
 * black (night), following the system theme like the original. */
function Splash() {
  return (
    <div className="rdp-page absolute inset-0 z-[90] flex items-center justify-center">
      <img
        src="/brand/redotpay-logo.png"
        alt="RedotPay"
        className="h-[52px] w-auto select-none dark:hidden"
        draggable={false}
      />
      <img
        src="/brand/redotpay-logo-white.png"
        alt="RedotPay"
        className="hidden h-[52px] w-auto select-none dark:block"
        draggable={false}
      />
    </div>
  );
}

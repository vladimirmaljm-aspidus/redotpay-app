/* ============================================================
   RedotPay — domain types
   ============================================================ */

export type TxStatus =
  | "Authorized"
  | "Pending"
  | "Cleared"
  | "Declined"
  | "Reopened"
  | "Successful"
  | "Completed";
export type TxKind = "card" | "deposit" | "crypto";
export type TxIcon =
  | "car"
  | "taxi"
  | "store"
  | "plus"
  | "building"
  | "withdraw"
  | "receive";

/** Card spend / deposit record. */
export interface Transaction {
  id: string;
  kind: TxKind;
  merchant: string;
  icon: TxIcon;
  cardLast4?: string;
  /** ISO timestamp shown in lists (local device time). */
  timestamp: string;
  amount: number; // negative = spend
  currency: "AED" | "EUR" | "USDT";
  status: TxStatus;
  /** Points earned from this transaction (card spends). */
  points?: number;
  /* Card transaction extras */
  usdtAmount?: number;
  mcc?: string;
  txType?: string;
  category?: string;
  paymentMethod?: string;
  /* Deposit extras */
  orderId?: string;
  channelTxId?: string;
  remittance?: string;
  platformFee?: number;
  method?: string;
  depositType?: string;
  /** created_at shown on the deposit Details tab (UTC-based). */
  createdAt?: string;
  /** Payer / receiver blocks shown at the bottom of the Details tab. */
  payer?: { name: string; account: string; bank?: string; swift?: string };
  receiver?: { name: string; account: string; bic?: string };
  /** Status timeline for deposits. Each step may carry an explicit
   * state: done (green check), failed (red X) or active (orange pulse). */
  timeline?: TimelineStep[];
  /* Crypto transfer extras (Withdraw / Receive — IMG_7080-82).
     The list row shows the GROSS amount (-279.00 USDT), while the
     detail hero shows the NET amount after the fee (-277.00 USDT). */
  /** Hero title on the detail screen ("Withdraw" / "Received from deki"). */
  cryptoTitle?: string;
  /** Net amount rendered in the detail hero. */
  headerAmount?: number;
  network?: string;
  address?: string;
  fee?: number;
  /** On-chain hash (rendered underlined + copyable). */
  txid?: string;
  /** Platform reference ("Transaction ID" row on withdraw details). */
  txRefId?: string;
  sender?: string;
  senderUid?: string;
  /** Full "Created on" value, e.g. "2026-12-24 18:32:21". */
  createdFull?: string;
  /** Withdraw details show the paper-plane promo banner (IMG_7081). */
  showBanner?: boolean;
}

export interface TimelineStep {
  title: string;
  time: string;
  desc: string;
  state?: "done" | "failed" | "active";
}

export interface Recipient {
  id: string;
  name: string;
  avatar: string; // path under /brand/
}

export type NotifCategory = "Transaction" | "System";

export interface NotificationItem {
  id: string;
  category: NotifCategory;
  title: string;
  body: string;
  /** Display time, e.g. "12-22 12:53". */
  time: string;
  read: boolean;
}

export interface CardInfo {
  id: string;
  brand: "visa";
  last4: string;
  color: string;
  walletAdded: boolean;
  frozen: boolean;
}

export interface Profile {
  name: string;
  avatar: string;
  /** Estimated total value shown on Home. */
  totalValue: number;
  currency: "AED";
  hideBalance: boolean;
  /** Masked email shown on the Profile page. */
  email: string;
  /** Account UID (copyable). */
  uid: string;
  /** Reward points balance. */
  points: number;
  /** KYC verification badges. */
  kyc: string[];
  /** App version shown in About us. */
  appVersion: string;
}

export type FiatCode = "AED" | "USD" | "EUR" | "GBP" | "SAR";

/** One crypto asset row in the Assets tab (balance may be 0). */
export interface AssetToken {
  symbol: string; // "USDT", "BTC", ...
  name: string; // "TetherUS", "Bitcoin", ...
  /** Network label under the symbol on detail pages. */
  network: string;
  /** Demo balance (only USDT is funded in the reference app). */
  balance: number;
  /** Demo price in USDT (matches the Trade tab pairs). */
  priceUsdt: number;
  /** 24h change, e.g. "+0.12%" (matches the Trade tab pairs). */
  change24h: string;
}

/** One fiat balance row in the Assets > Fiat tab. */
export interface FiatAsset {
  symbol: FiatCode;
  name: string;
  balance: number;
}

export interface ExchangeRates {
  /** 1 USDT in AED. */
  usdtAed: number;
  /** Fee taken on the demo 100,000 USDT swap. */
  swapFeeUsdt: number;
  /** Demo swap notional. */
  swapNotional: number;
  /** Units of fiat per 1 USDT — used by the cash-out currency picker. */
  fiatPerUsdt: Record<FiatCode, number>;
}

export interface BootstrapPayload {
  profile: Profile;
  card: CardInfo;
  transactions: Transaction[];
  recipients: Recipient[];
  notifications: NotificationItem[];
  rates: ExchangeRates;
  /** Crypto asset list (Assets tab, Crypto). */
  assets: AssetToken[];
  /** Fiat asset list (Assets tab, Fiat). */
  fiatAssets: FiatAsset[];
  /** Support tickets (Tickets screen) — bundled, like assets. */
  tickets: Ticket[];
}

/* ---------- Support tickets (IMG_7071-78) ---------- */

export type TicketStatus = "Under review" | "Approved";

/** One chat message inside a ticket's Status thread. */
export interface TicketMessage {
  from: "bot" | "user";
  text: string;
  /** Timestamp under the bubble, e.g. "2026-12-24 07:45:43". */
  time: string;
  /** Optional white pill CTA rendered inside the bubble. */
  action?: "Continue";
}

export interface Ticket {
  id: string;
  /** Card title on the list, e.g. "Local currency deposit pending". */
  title: string;
  status: TicketStatus;
  /** Creation time on the list, e.g. "2026-12-24 16:58". */
  created: string;
  /** Full seconds value on the detail page, e.g. "2026-12-24 16:58:15". */
  createdFull: string;
  ticketId: string;
  /** Type shown on the detail page, e.g. "Local currency deposit pending". */
  type: string;
  /** Chat thread (drives the "Track progress" button + Status screen). */
  thread?: TicketMessage[];
}

export type TabId = "home" | "cards" | "recipients" | "assets" | "trade";

export type ScreenId =
  | "transactions"
  | "tx-detail"
  | "deposit-detail"
  | "notifications"
  | "under-review"
  | "send"
  | "receive"
  | "scan"
  | "more"
  | "deposit"
  | "profile"
  | "invite"
  | "asset-detail"
  | "bank-transfer"
  | "tickets"
  | "ticket-detail"
  | "ticket-status"
  | "crypto-detail";

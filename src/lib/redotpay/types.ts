/* ============================================================
   RedotPay — domain types
   ============================================================ */

export type TxStatus =
  | "Authorized"
  | "Pending"
  | "Cleared"
  | "Declined"
  | "Reopened";
export type TxKind = "card" | "deposit";
export type TxIcon = "car" | "taxi" | "store" | "plus" | "building";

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
  currency: "AED" | "EUR";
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
  /** Sender bank block (Details tab), as shown by the real app. */
  senderName?: string;
  senderAccount?: string;
  senderBank?: string;
  senderBic?: string;
  /** Recipient (personal funding account) block (Details tab). */
  recipientName?: string;
  recipientAccount?: string;
  recipientBic?: string;
  /** Status timeline for deposits. `state` drives the step marker:
   *  done = green check, failed = red X, active = orange pulsing dot.
   *  Omitted → derived (last step of a Declined deposit = failed). */
  timeline?: {
    title: string;
    time: string;
    desc: string;
    state?: "done" | "failed" | "active";
  }[];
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

export interface ExchangeRates {
  /** 1 USDT in AED. */
  usdtAed: number;
  /** Fee taken on the demo 100,000 USDT swap. */
  swapFeeUsdt: number;
  /** Demo swap notional. */
  swapNotional: number;
}

export interface BootstrapPayload {
  profile: Profile;
  card: CardInfo;
  transactions: Transaction[];
  recipients: Recipient[];
  notifications: NotificationItem[];
  rates: ExchangeRates;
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
  | "profile";

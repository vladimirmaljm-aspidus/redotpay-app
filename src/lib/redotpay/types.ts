/* ============================================================
   RedotPay — domain types
   ============================================================ */

export type TxStatus = "Authorized" | "Pending" | "Cleared" | "Declined";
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
  /** Payer / receiver blocks shown at the bottom of the Details tab. */
  payer?: { name: string; account: string; bank?: string; swift?: string };
  receiver?: { name: string; account: string; bic?: string };
  /** Status timeline for deposits. */
  timeline?: { title: string; time: string; desc: string }[];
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
  | "bank-transfer";

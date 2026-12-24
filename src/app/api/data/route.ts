import { NextResponse } from "next/server";
import { DATA } from "@/lib/redotpay/data";
import type { BootstrapPayload, Transaction } from "@/lib/redotpay/types";

export const dynamic = "force-dynamic";

/* ============================================================
   GET /api/data — full RedotPay demo payload.

   Primary source: Supabase Postgres (public.rdp_* tables).
   Fallback: the bundled demo dataset (identical values) so the
   app keeps working even if the database is unreachable.
   ============================================================ */

const SUPABASE_URL = process.env.SUPABASE_URL ?? "https://nwmwdsslgozqwuufjudj.supabase.co";
const SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY ?? "";

/* Raw row shapes (snake_case, as stored in Postgres). */
interface ProfileRow {
  name: string;
  avatar: string;
  total_value: number;
  currency: "AED";
  hide_balance: boolean;
}
interface CardRow {
  id: string;
  brand: "visa";
  last4: string;
  color: string;
  wallet_added: boolean;
  frozen: boolean;
}
interface TxRow {
  id: string;
  kind: "card" | "deposit";
  merchant: string;
  icon: string;
  card_last4: string | null;
  ts: string;
  amount: number;
  currency: "AED" | "EUR";
  status: string;
  points: number | null;
  usdt_amount: number | null;
  mcc: string | null;
  tx_type: string | null;
  category: string | null;
  payment_method: string | null;
  order_id: string | null;
  channel_tx_id: string | null;
  remittance: string | null;
  platform_fee: number | null;
  method: string | null;
  deposit_type: string | null;
  created_at: string | null;
  payer: Transaction["payer"] | null;
  receiver: Transaction["receiver"] | null;
  timeline: Transaction["timeline"] | null;
}
interface RecipientRow {
  id: string;
  name: string;
  avatar: string;
}
interface NotificationRow {
  id: string;
  category: "Transaction" | "System";
  title: string;
  body: string;
  time: string;
  is_read: boolean;
}
interface RatesRow {
  usdt_aed: number;
  swap_fee_usdt: number;
  swap_notional: number;
}

async function fetchTable<T>(table: string, order?: string): Promise<T[] | null> {
  try {
    const url = new URL(`${SUPABASE_URL}/rest/v1/${table}`);
    url.searchParams.set("select", "*");
    if (order) url.searchParams.set("order", order);
    const res = await fetch(url, {
      headers: {
        apikey: SERVICE_KEY,
        Authorization: `Bearer ${SERVICE_KEY}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T[];
  } catch {
    return null;
  }
}

async function loadFromSupabase(): Promise<BootstrapPayload | null> {
  if (!SERVICE_KEY) return null;

  const [profiles, cards, txs, recipients, notifications, rates] =
    await Promise.all([
      fetchTable<ProfileRow>("rdp_profile"),
      fetchTable<CardRow>("rdp_card"),
      fetchTable<TxRow>("rdp_transactions", "sort_index.asc"),
      fetchTable<RecipientRow>("rdp_recipients"),
      fetchTable<NotificationRow>("rdp_notifications"),
      fetchTable<RatesRow>("rdp_rates"),
    ]);

  if (
    !profiles?.length ||
    !cards?.length ||
    !txs ||
    !recipients ||
    !notifications ||
    !rates?.length
  ) {
    return null;
  }

  const status = (s: string) =>
    (
      ["Authorized", "Pending", "Cleared", "Declined", "Reopened"].includes(s)
        ? s
        : "Pending"
    ) as Transaction["status"];

  return {
    profile: {
      ...DATA.profile,
      name: profiles[0].name,
      avatar: profiles[0].avatar,
      totalValue: profiles[0].total_value,
      currency: profiles[0].currency,
      hideBalance: profiles[0].hide_balance,
    },
    card: {
      id: cards[0].id,
      brand: cards[0].brand,
      last4: cards[0].last4,
      color: cards[0].color,
      walletAdded: cards[0].wallet_added,
      frozen: cards[0].frozen,
    },
    transactions: txs.map((t) => ({
      id: t.id,
      kind: t.kind,
      merchant: t.merchant,
      icon: t.icon as Transaction["icon"],
      cardLast4: t.card_last4 ?? undefined,
      timestamp: t.ts,
      amount: t.amount,
      currency: t.currency,
      status: status(t.status),
      points: t.points ?? undefined,
      usdtAmount: t.usdt_amount ?? undefined,
      mcc: t.mcc ?? undefined,
      txType: t.tx_type ?? undefined,
      category: t.category ?? undefined,
      paymentMethod: t.payment_method ?? undefined,
      orderId: t.order_id ?? undefined,
      channelTxId: t.channel_tx_id ?? undefined,
      remittance: t.remittance ?? undefined,
      platformFee: t.platform_fee ?? undefined,
      method: t.method ?? undefined,
      depositType: t.deposit_type ?? undefined,
      createdAt: t.created_at ?? undefined,
      payer: t.payer ?? undefined,
      receiver: t.receiver ?? undefined,
      timeline: t.timeline ?? undefined,
    })),
    recipients: recipients.map((r) => ({
      id: r.id,
      name: r.name,
      avatar: r.avatar,
    })),
    notifications: notifications.map((x) => ({
      id: x.id,
      category: x.category,
      title: x.title,
      body: x.body,
      time: x.time,
      read: x.is_read,
    })),
    rates: {
      ...DATA.rates,
      usdtAed: rates[0].usdt_aed,
      swapFeeUsdt: rates[0].swap_fee_usdt,
      swapNotional: rates[0].swap_notional,
    },
    // Static asset lists always come from the bundled dataset.
    assets: DATA.assets,
    fiatAssets: DATA.fiatAssets,
    tickets: DATA.tickets,
  };
}

export async function GET() {
  const payload = (await loadFromSupabase()) ?? DATA;
  return NextResponse.json(payload);
}

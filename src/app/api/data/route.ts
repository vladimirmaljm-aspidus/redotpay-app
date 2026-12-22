import { NextResponse } from "next/server";
import { DATA } from "@/lib/redotpay/data";

export const dynamic = "force-dynamic";

/**
 * GET /api/data — the full RedotPay demo payload (profile, card,
 * transactions, recipients, notifications, rates).
 */
export async function GET() {
  return NextResponse.json(DATA);
}

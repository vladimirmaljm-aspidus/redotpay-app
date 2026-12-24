import type { BootstrapPayload } from "./types";

/* ============================================================
   RedotPay — demo dataset. Every value is taken 1:1 from the
   reference app screenshots (Dec 22, 2026 session).

   This module acts as the "database". Swap it for Supabase later
   by keeping the same shape (see /api/data).
   ============================================================ */

export const DATA: BootstrapPayload = {
  profile: {
    name: "Vladimir Maljm",
    avatar: "/brand/avatar-lion-real.png",
    totalValue: 336.51,
    currency: "AED",
    hideBalance: false,
    email: "vma***@gmail.com",
    uid: "1270326394",
    points: 84.45,
    kyc: ["Approved", "Basic"],
    appVersion: "V4.0.2",
  },

  card: {
    id: "card-7867",
    brand: "visa",
    last4: "7867",
    color: "#7085CB",
    walletAdded: true,
    frozen: false,
  },

  transactions: [
    {
      id: "tx-carguru",
      kind: "card",
      merchant: "800 Carguru Mobile",
      icon: "car",
      cardLast4: "7867",
      timestamp: "2026-12-22T12:53:16",
      amount: -300.0,
      currency: "AED",
      status: "Authorized",
      points: 83.51,
      usdtAmount: -83.5169,
      mcc: "Auto Body Repair Shops",
      txType: "Card Transaction",
      category: "Consumption",
      paymentMethod: "Balance",
    },
    {
      id: "tx-cars-taxi",
      kind: "card",
      merchant: "CARS TAXI SERVICES",
      icon: "taxi",
      cardLast4: "7867",
      timestamp: "2026-12-22T08:29:25",
      amount: -45.5,
      currency: "AED",
      status: "Cleared",
      points: 12.66,
    },
    {
      id: "tx-cherry",
      kind: "card",
      merchant: "CHERRY EXPRESS MINIMA",
      icon: "store",
      cardLast4: "7867",
      timestamp: "2026-12-21T20:52:46",
      amount: -21.0,
      currency: "AED",
      status: "Cleared",
      points: 5.84,
    },
    {
      id: "tx-dep-18000",
      kind: "deposit",
      merchant: "Deposit",
      icon: "plus",
      timestamp: "2026-12-21T16:56:29",
      amount: 18000.0,
      currency: "EUR",
      status: "Declined",
      orderId: "PIN20261221125628358064",
      channelTxId: "33f1b3e0-f5a5-49ec-b2af-f264b9888abb",
      remittance: "BOROW",
      platformFee: 0.0,
      method: "Funding Account",
      depositType: "VBA Deposit",
      createdAt: "2026-12-21 20:56:29",
      timeline: [
        {
          title: "Request submitted",
          time: "2026-12-21 16:56:29",
          desc: "Deposit request received from your funding account.",
        },
        {
          title: "Processing",
          time: "2026-12-21 16:56:29",
          desc: "Under review by our payments partner. Est. arrival: 1-3 business days.",
        },
        {
          title: "Declined",
          time: "2026-12-23 18:24:07",
          desc: "The review did not pass due to incomplete documentation. Please resubmit with complete supporting documents or contact customer support.",
        },
      ],
    },
    {
      id: "tx-dep-19980",
      kind: "deposit",
      merchant: "Deposit",
      icon: "plus",
      timestamp: "2026-12-21T16:52:47",
      amount: 19980.0,
      currency: "EUR",
      status: "Declined",
      orderId: "PIN20261221125247125374",
      channelTxId: "a4c2e8f1-7b3d-4e9a-8c21-5d0f6b7e9a11",
      remittance: "BOROW",
      platformFee: 0.0,
      method: "Funding Account",
      depositType: "VBA Deposit",
      createdAt: "2026-12-21 20:52:47",
      timeline: [
        {
          title: "Request submitted",
          time: "2026-12-21 16:52:47",
          desc: "Deposit request received from your funding account.",
        },
        {
          title: "Processing",
          time: "2026-12-21 16:52:47",
          desc: "Under review by our payments partner. Est. arrival: 1-3 business days.",
        },
        {
          title: "Declined",
          time: "2026-12-23 19:05:33",
          desc: "The review did not pass due to incomplete documentation. Please resubmit with complete supporting documents or contact customer support.",
        },
      ],
    },
    {
      id: "tx-dep-9960",
      kind: "deposit",
      merchant: "Deposit",
      icon: "plus",
      timestamp: "2026-12-21T16:51:29",
      amount: 9960.0,
      currency: "EUR",
      status: "Reopened",
      orderId: "PIN20261221125129369240",
      channelTxId: "c7d9a2b4-6e1f-4b8c-9a3d-2e5f7a8b0c12",
      remittance: "BOROW",
      platformFee: 0.0,
      method: "Funding Account",
      depositType: "VBA Deposit",
      createdAt: "2026-12-21 20:51:29",
      timeline: [
        {
          title: "Request submitted",
          time: "2026-12-21 16:51:29",
          desc: "Deposit request received from your funding account.",
          state: "done",
        },
        {
          title: "Processing",
          time: "2026-12-21 16:51:29",
          desc: "Under review by our payments partner. Est. arrival: 1-3 business days.",
          state: "done",
        },
        {
          title: "Declined",
          time: "2026-12-23 20:11:41",
          desc: "The review did not pass due to incomplete documentation. Please resubmit with complete supporting documents or contact customer support.",
          state: "failed",
        },
        {
          title: "Case reopened",
          time: "2026-12-24 09:47:33",
          desc: "Your case has been reopened and assigned to our compliance team for a repeat review of the submitted documentation.",
          state: "done",
        },
        {
          title: "Compliance re-review in progress",
          time: "2026-12-24 09:48:05",
          desc: "A repeat compliance review of your documentation is underway. Estimated completion: 1-2 business days. We may contact you if additional documents are required.",
          state: "active",
        },
      ],
    },
    {
      id: "tx-future-link",
      kind: "card",
      merchant: "FUTURE LINK LLC",
      icon: "taxi",
      cardLast4: "7867",
      timestamp: "2026-12-20T01:44:13",
      amount: -30.0,
      currency: "AED",
      status: "Cleared",
      points: 8.3,
    },
  ],

  recipients: [
    {
      id: "rcp-deki",
      name: "deki",
      avatar: "/brand/avatar-bear-real.png",
    },
  ],

  notifications: [
    {
      id: "ntf-case-reopened",
      category: "System",
      title: "Deposit case reopened",
      body: "Your deposit of 9,960.00 EUR has been reopened and is under a repeat compliance review. We will notify you as soon as the review is completed.",
      time: "12-24 09:47",
      read: false,
    },
    {
      id: "ntf-points-83",
      category: "Transaction",
      title: "Points arrived: 83.51",
      body: "Congratulations! Your card transaction has been successfully settled, and the reward points have been credited to your account.",
      time: "12-22 12:53",
      read: true,
    },
    {
      id: "ntf-tx-carguru",
      category: "Transaction",
      title: "Transaction successful",
      body: "Card 7867 transaction successful · 800 Carguru Mobile 300.00AED",
      time: "12-22 12:53",
      read: true,
    },
    {
      id: "ntf-points-12",
      category: "Transaction",
      title: "Points arrived: 12.66",
      body: "Congratulations! Your card transaction has been successfully settled, and the reward points have been credited to your account.",
      time: "12-22 08:29",
      read: true,
    },
    {
      id: "ntf-tx-taxi",
      category: "Transaction",
      title: "Transaction successful",
      body: "Card 7867 transaction successful · CARS TAXI SERVICES 45.50AED",
      time: "12-22 08:29",
      read: true,
    },
    {
      id: "ntf-doc",
      category: "System",
      title: "One Small Step to Keep Your Transfer Safe",
      body: "Please upload the requested document to complete your Multi-Currency Wallet transfer.",
      time: "12-22 03:28",
      read: true,
    },
    {
      id: "ntf-points-5",
      category: "Transaction",
      title: "Points arrived: 5.84",
      body: "Congratulations! Your card transaction has been successfully settled, and the reward points have been credited to your account.",
      time: "12-21 20:53",
      read: true,
    },
  ],

  rates: {
    usdtAed: 3.6625,
    swapFeeUsdt: 11.236,
    swapNotional: 100000,
  },
};

/** 100,000 USDT − 11.236 fee = 99,988.764 × 3.6625 = 366,208.84 AED (as shown). */
export function swapQuote(notional: number, rates = DATA.rates): number {
  const net = notional - rates.swapFeeUsdt;
  return Math.round(net * rates.usdtAed * 100) / 100;
}

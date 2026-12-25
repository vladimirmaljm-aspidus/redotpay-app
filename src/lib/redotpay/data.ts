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
    totalValue: 340.17,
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
    /* Crypto transfer pair (IMG_7080-82, Dec 24 2026 evening):
       280.00 USDT received from "deki", then 279.00 USDT withdrawn
       on-chain (2.00 fee → 277.00 net). Net balance effect +1.00 USDT
       ≈ +3.66 AED → 336.51 → 340.17 AED. */
    {
      id: "tx-crypto-withdraw",
      kind: "crypto",
      merchant: "Withdrawal",
      icon: "withdraw",
      timestamp: "2026-12-24T18:32:21",
      amount: -279.0,
      currency: "USDT",
      status: "Successful",
      cryptoTitle: "Withdraw",
      headerAmount: -277.0,
      network: "Tron(TRC20)",
      address: "TLA64MCJCHFxUNbtbUKBtsfPfJhuzqBhkt",
      fee: 2.0,
      txid: "285cffbcfb9acb39548880c4fa11251c0ca9d8aa14e7d5552b3e6c0299b4820a",
      txRefId: "TX20261224143220917204608",
      createdFull: "2026-12-24 18:32:21",
      showBanner: true,
    },
    {
      id: "tx-crypto-receive",
      kind: "crypto",
      merchant: "Receive",
      icon: "receive",
      timestamp: "2026-12-24T18:26:15",
      amount: 280.0,
      currency: "USDT",
      status: "Completed",
      cryptoTitle: "Received from deki",
      headerAmount: 280.0,
      sender: "dxb*************com",
      senderUid: "127***6394",
      fee: 0.0,
      orderId: "TIS20261224142615826257062",
      createdFull: "2026-12-24 18:26:15",
    },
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
      payer: {
        name: "1HOME D.O.O.",
        account: "SI56101000061027545",
        bank: "BANKA INTESA SANPAOLO D.D.",
        swift: "BAKOSI2XXXX",
      },
      receiver: {
        name: "VLADIMIR MALJM",
        account: "MT19CFTE280040000000000006545665",
        bic: "CFTEMTM1",
      },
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
      payer: {
        name: "1HOME D.O.O.",
        account: "SI56101000061027545",
        bank: "BANKA INTESA SANPAOLO D.D.",
        swift: "BAKOSI2XXXX",
      },
      receiver: {
        name: "VLADIMIR MALJM",
        account: "MT19CFTE280040000000000006545665",
        bic: "CFTEMTM1",
      },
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
      /* 9,960 EUR — declined on Dec 23, then REOPENED on Dec 24 for a
         repeat compliance review (orange in-progress step). */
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
      payer: {
        name: "1HOME D.O.O.",
        account: "SI56101000061027545",
        bank: "BANKA INTESA SANPAOLO D.D.",
        swift: "BAKOSI2XXXX",
      },
      receiver: {
        name: "VLADIMIR MALJM",
        account: "MT19CFTE280040000000000006545665",
        bic: "CFTEMTM1",
      },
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
          time: "2026-12-24 10:15:26",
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
      read: false,
    },
    {
      id: "ntf-tx-carguru",
      category: "Transaction",
      title: "Transaction successful",
      body: "Card 7867 transaction successful · 800 Carguru Mobile 300.00AED",
      time: "12-22 12:53",
      read: false,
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

  /* Full asset list — exactly like the real app's Assets tab: every
     supported token is visible even with a 0 balance. Prices match
     the Trade tab pairs (BTC/ETH/SOL/USDT); the rest are demo values. */
  assets: [
    {
      symbol: "USDT",
      name: "TetherUS",
      network: "Tron (TRC20)",
      balance: 92.83,
      priceUsdt: 1,
      change24h: "+0.12%",
    },
    {
      symbol: "BTC",
      name: "Bitcoin",
      network: "Bitcoin",
      balance: 0,
      priceUsdt: 96412.5,
      change24h: "-1.24%",
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      network: "Ethereum (ERC20)",
      balance: 0,
      priceUsdt: 3318.2,
      change24h: "+2.06%",
    },
    {
      symbol: "USDC",
      name: "USD Coin",
      network: "Ethereum (ERC20)",
      balance: 0,
      priceUsdt: 1.0001,
      change24h: "+0.01%",
    },
    {
      symbol: "SOL",
      name: "Solana",
      network: "Solana",
      balance: 0,
      priceUsdt: 214.38,
      change24h: "+4.51%",
    },
    {
      symbol: "XRP",
      name: "XRP",
      network: "XRP Ledger",
      balance: 0,
      priceUsdt: 2.4117,
      change24h: "+1.85%",
    },
    {
      symbol: "BNB",
      name: "BNB",
      network: "BNB Smart Chain (BEP20)",
      balance: 0,
      priceUsdt: 692.4,
      change24h: "-0.62%",
    },
    {
      symbol: "DOGE",
      name: "Dogecoin",
      network: "Dogecoin",
      balance: 0,
      priceUsdt: 0.3193,
      change24h: "+3.42%",
    },
    {
      symbol: "TRX",
      name: "TRON",
      network: "Tron (TRC20)",
      balance: 0,
      priceUsdt: 0.2583,
      change24h: "+0.88%",
    },
    {
      symbol: "LTC",
      name: "Litecoin",
      network: "Litecoin",
      balance: 0,
      priceUsdt: 104.85,
      change24h: "-0.37%",
    },
  ],

  fiatAssets: [
    { symbol: "AED", name: "UAE Dirham", balance: 0 },
    { symbol: "EUR", name: "Euro", balance: 0 },
    { symbol: "USD", name: "US Dollar", balance: 0 },
  ],

  /* Support tickets — 1:1 with the real app (IMG_7071-78). Times in
     the list are local; bubble texts quote local times, thread
     timestamps are UTC. Ticket 5's ID follows the app's ID pattern
     (it is scrolled off-screen in the reference screenshot). */
  tickets: [
    {
      id: "tkt-deposit-pending",
      title: "Local currency deposit pending",
      status: "Under review",
      created: "2026-12-24 16:58",
      createdFull: "2026-12-24 16:58:15",
      ticketId: "TICKET20261224085815249936",
      type: "Local currency deposit pending",
    },
    {
      id: "tkt-tx-verification",
      title: "Transaction Verification",
      status: "Under review",
      created: "2026-12-24 07:45",
      createdFull: "2026-12-24 07:45:43",
      ticketId: "TICKET20261224114543637649",
      type: "Transaction Verification",
      thread: [
        {
          from: "bot",
          text: "You haven’t submitted your request (TICKET20261224114543637649) yet. Please complete your details to start the process.",
          time: "2026-12-24 07:45:43",
        },
        {
          from: "user",
          text: "I submitted request TICKET20261224114543637649 on Dec 24, 2026 at 13:24:41.",
          time: "2026-12-24 09:24:41",
        },
        {
          from: "bot",
          text: "We’re checking your details. This usually takes 1-3 business day.",
          time: "2026-12-24 09:24:42",
        },
      ],
    },
    {
      id: "tkt-fiat-deposit",
      title: "FIAT DEPOSIT",
      status: "Approved",
      created: "2026-12-22 03:28",
      createdFull: "2026-12-22 03:28:06",
      ticketId: "TICKET20261222072806757847",
      type: "FIAT DEPOSIT",
      thread: [
        {
          from: "user",
          text: "I submitted request TICKET20261222072806757847 on Dec 22, 2026 at 15:14:14.",
          time: "2026-12-22 11:14:14",
        },
        {
          from: "bot",
          text: "We’re checking your details. This usually takes 1-3 business day.",
          time: "2026-12-22 11:14:15",
        },
        {
          from: "bot",
          text: "We need more details to move forward with TICKET20261222072806757847. Please provide them as soon as possible.",
          time: "2026-12-23 01:59:13",
          action: "Continue",
        },
        {
          from: "user",
          text: "I submitted request TICKET20261222072806757847 on Dec 23, 2026 at 12:41:37.",
          time: "2026-12-23 08:41:37",
        },
        {
          from: "bot",
          text: "We’re checking your details. This usually takes 1-3 business day.",
          time: "2026-12-23 08:41:38",
        },
        {
          from: "bot",
          text: "We need more details to move forward with TICKET20261222072806757847. Please provide them as soon as possible.",
          time: "2026-12-23 13:30:25",
          action: "Continue",
        },
        {
          from: "user",
          text: "I submitted request TICKET20261222072806757847 on Dec 23, 2026 at 18:05:29.",
          time: "2026-12-23 14:05:29",
        },
        {
          from: "bot",
          text: "We’re checking your details. This usually takes 1-3 business day.",
          time: "2026-12-23 14:05:30",
        },
        {
          from: "bot",
          text: "We need more details to move forward with TICKET20261222072806757847. Please provide them as soon as possible.",
          time: "2026-12-24 01:18:46",
          action: "Continue",
        },
        {
          from: "user",
          text: "I submitted request TICKET20261222072806757847 on Dec 24, 2026 at 13:10:41.",
          time: "2026-12-24 09:10:41",
        },
        {
          from: "bot",
          text: "We’re checking your details. This usually takes 1-3 business day.",
          time: "2026-12-24 09:10:42",
        },
        {
          from: "bot",
          text: "Ticket TICKET20261222072806757847 has been approved.",
          time: "2026-12-24 10:46:50",
        },
      ],
    },
    {
      id: "tkt-info-questionnaire",
      title: "Info Questionnaire",
      status: "Approved",
      created: "2026-07-29 16:01",
      createdFull: "2026-07-29 16:01:42",
      ticketId: "TICKET20260729080142692175",
      type: "Info Questionnaire",
    },
    {
      id: "tkt-excessive-remittance",
      title: "Excessive Remittance",
      status: "Under review",
      created: "2026-06-25 14:33",
      createdFull: "2026-06-25 14:33:09",
      ticketId: "TICKET20260625063309142786",
      type: "Excessive Remittance",
    },
  ],

  rates: {
    usdtAed: 3.6625,
    swapFeeUsdt: 11.236,
    swapNotional: 100000,
    /* Units of fiat per 1 USDT — AED is the real app rate; the rest
       are demo cross-rates for the cash-out currency picker. */
    fiatPerUsdt: {
      AED: 3.6625,
      USD: 0.9973,
      EUR: 0.918,
      GBP: 0.7865,
      SAR: 3.741,
    },
  },
};

/** 100,000 USDT − 11.236 fee = 99,988.764 × 3.6625 = 366,208.84 AED (as shown). */
export function swapQuote(notional: number, rates = DATA.rates): number {
  const net = notional - rates.swapFeeUsdt;
  return Math.round(net * rates.usdtAed * 100) / 100;
}

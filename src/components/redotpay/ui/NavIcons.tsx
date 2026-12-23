"use client";

import { useId } from "react";

/* ============================================================
   RedotPay navigation icons — hand-drawn to match the official
   app 1:1: solid FILLED glyphs (not outline), matching the
   App Store screenshots (filled house with door notch, filled
   card with stripe, filled people, filled coin with $, filled
   QR with three corner squares).
   ============================================================ */

/** Filled house with a door cut-out — the official Home glyph. */
export function IconHomeFilled({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
      <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
    </svg>
  );
}

/** Filled credit card with a horizontal stripe — the official Card glyph. */
export function IconCardFilled({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M5.25 4h13.5a3 3 0 0 1 3 3v1.3a.45.45 0 0 1-.45.45H2.7a.45.45 0 0 1-.45-.45V7a3 3 0 0 1 3-3Z" />
      <path d="M2.25 10.55h19.5V17a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3v-6.45Z" />
      <path d="M5.4 13.1h3.3a.6.6 0 0 1 .6.6v.9a.6.6 0 0 1-.6.6H5.4a.6.6 0 0 1-.6-.6v-.9a.6.6 0 0 1 .6-.6Z" opacity="0.5" />
    </svg>
  );
}

/** Filled two-people silhouette — the official Recipients glyph. */
export function IconRecipientsFilled({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {/* back person */}
      <g fill="currentColor">
        <circle cx="16.4" cy="7" r="2.9" />
        <path d="M16.4 11c-2.6 0-4.85 1.62-4.85 3.78v1.06c0 .6.5 1.1 1.1 1.1h7.5c.6 0 1.1-.5 1.1-1.1v-1.06C21.25 12.62 19 11 16.4 11Z" />
      </g>
      {/* front person, separated by a rim in the bar color */}
      <g
        fill="currentColor"
        stroke="var(--rdp-nav-bg, #fff)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <circle cx="9.2" cy="8.7" r="3.9" />
        <path d="M9.2 13.75c-3.7 0-6.7 2.24-6.7 5.05v1.3c0 .66.54 1.2 1.2 1.2h11c.66 0 1.2-.54 1.2-1.2v-1.3c0-2.8-3-5.05-6.7-5.05Z" />
      </g>
    </svg>
  );
}

/** Filled coin with a $ — the official Assets glyph. */
export function IconAssetsFilled({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.4" fill="currentColor" />
      <text
        x="12"
        y="12.8"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="12.5"
        fontWeight="700"
        fill="var(--rdp-nav-bg, #fff)"
      >
        $
      </text>
    </svg>
  );
}

/** Filled QR code with three corner squares — the official QR glyph. */
export function IconQrFilled({ className }: { className?: string }) {
  const maskId = `qr-mask-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <mask id={maskId}>
        <rect width="24" height="24" fill="white" />
        <rect x="5" y="5" width="2.6" height="2.6" rx="0.7" fill="black" />
        <rect x="17" y="5" width="2.6" height="2.6" rx="0.7" fill="black" />
        <rect x="5" y="17" width="2.6" height="2.6" rx="0.7" fill="black" />
      </mask>
      <g fill="currentColor" mask={`url(#${maskId})`}>
        {/* finder squares */}
        <rect x="2.6" y="2.6" width="7.4" height="7.4" rx="1.9" />
        <rect x="14" y="2.6" width="7.4" height="7.4" rx="1.9" />
        <rect x="2.6" y="14" width="7.4" height="7.4" rx="1.9" />
        {/* center + data dots */}
        <rect x="11" y="11" width="2.6" height="2.6" rx="0.8" />
        <rect x="15.2" y="15.2" width="2.5" height="2.5" rx="0.8" />
        <rect x="18.4" y="18.4" width="2.5" height="2.5" rx="0.8" />
        <rect x="18.4" y="15.2" width="2.5" height="2.5" rx="0.8" />
        <rect x="15.2" y="18.4" width="2.5" height="2.5" rx="0.8" />
      </g>
    </svg>
  );
}

/** Chunky scan-frame glyph — thick corner brackets with a solid
 * center bar, matching the official Scan button icon. */
export function IconScanFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.8}
      strokeLinecap="round"
    >
      <path d="M4 9V6.2A2.2 2.2 0 0 1 6.2 4H9" />
      <path d="M15 4h2.8A2.2 2.2 0 0 1 20 6.2V9" />
      <path d="M20 15v2.8a2.2 2.2 0 0 1-2.2 2.2H15" />
      <path d="M9 20H6.2A2.2 2.2 0 0 1 4 17.8V15" />
      <rect
        x="7.1"
        y="10.8"
        width="9.8"
        height="2.7"
        rx="1.35"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

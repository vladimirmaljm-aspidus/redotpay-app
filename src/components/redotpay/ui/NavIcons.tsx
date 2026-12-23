"use client";

import { useId } from "react";

/* ============================================================
   RedotPay navigation icons — redrawn 1:1 from 5× zooms of the
   real app: filled glyphs with knocked-out details.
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

/** Filled bank card — thin top band, taller lower body with a
 * chip pill (two stacked slabs like the real app glyph). */
export function IconCardFilled({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      {/* top band — thin, wide */}
      <rect x="2.4" y="4.2" width="19.2" height="4.4" rx="2.2" />
      {/* lower body — taller */}
      <rect x="2.4" y="11.4" width="19.2" height="8.4" rx="2.6" />
      {/* chip pill on lower body, left */}
      <path
        d="M4.9 14.2h3.4a1.1 1.1 0 0 1 1.1 1.1v2.5a1.1 1.1 0 0 1-1.1 1.1H4.9a1.1 1.1 0 0 1-1.1-1.1v-2.5a1.1 1.1 0 0 1 1.1-1.1Z"
        opacity="0.5"
      />
    </svg>
  );
}

/** Two-person silhouette — front figure filled, back figure peeking
 * behind with a knocked-out separation — official Recipients glyph. */
export function IconRecipientsFilled({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {/* back person */}
      <g fill="currentColor">
        <circle cx="16.6" cy="7.2" r="2.8" />
        <path d="M16.6 11c-2.5 0-4.7 1.55-4.7 3.6v1c0 .58.47 1.05 1.05 1.05h7.3c.58 0 1.05-.47 1.05-1.05v-1c0-2.05-2.2-3.6-4.7-3.6Z" />
      </g>
      {/* front person, rim separated */}
      <g
        fill="currentColor"
        stroke="var(--rdp-nav-bg, #fff)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <circle cx="9.1" cy="8.6" r="4" />
        <path d="M9.1 13.7c-3.65 0-6.6 2.16-6.6 4.87v1.28c0 .64.52 1.15 1.15 1.15h10.9c.63 0 1.15-.51 1.15-1.15v-1.28c0-2.7-2.95-4.87-6.6-4.87Z" />
      </g>
    </svg>
  );
}

/** Solid coin with a $ knocked out and a pronounced crescent bite
 * at the top right (rim sliver) — official Assets glyph. */
export function IconAssetsFilled({ className }: { className?: string }) {
  const maskId = `assets-mask-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <mask id={maskId}>
        <rect width="24" height="24" fill="white" />
        {/* $ knocked out */}
        <text
          x="12"
          y="16.4"
          textAnchor="middle"
          fontSize="12.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
          fill="black"
        >
          $
        </text>
        {/* crescent bite carved from the top right rim */}
        <circle cx="19.4" cy="4.4" r="4.4" fill="black" />
      </mask>
      {/* main disc with bite + $ knockout */}
      <circle cx="12" cy="12" r="9.4" fill="currentColor" mask={`url(#${maskId})`} />
      {/* detached rim sliver following the bite */}
      <path
        d="M14.7 2.36a9.4 9.4 0 0 1 6.9 6.86l-2.1.66a7.3 7.3 0 0 0-5.3-5.2l.5-2.32Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Trade glyph — white rounded square tile with a black zigzag
 * trend line inside, matching the official Trade button icon. */
export function IconTradeFilled({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.4" fill="currentColor" />
      <path
        d="M6.6 15.4l3.2-3.7 2.5 2 2.9-3.9 2.2 1.7"
        fill="none"
        stroke="var(--rdp-nav-bg, #141414)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

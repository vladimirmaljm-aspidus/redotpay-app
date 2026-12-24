"use client";

/* ============================================================
   RedotPay brand components — the logo mark and wordmark are
   extracted 1:1 from the reference app (authentic bitmap).
   ============================================================ */

/** Full logo: P mark + "RedotPay" wordmark (red on transparent). */
export function RdpLogo({ height = 24 }: { height?: number }) {
  const width = Math.round(height * (587 / 123));
  return (
    <img
      src="/brand/redotpay-logo.png"
      alt="RedotPay"
      width={width}
      height={height}
      draggable={false}
      decoding="async"
      className="select-none"
      style={{ height, width: "auto" }}
    />
  );
}

/** P mark only. */
export function PMark({ size = 32 }: { size?: number }) {
  return (
    <img
      src="/brand/p-mark.png"
      alt="RedotPay"
      width={size}
      height={size}
      draggable={false}
      decoding="async"
      className="select-none"
      style={{ height: size, width: "auto" }}
    />
  );
}

/** Tether (USDT) coin badge — the exact mark used by the real app:
    teal circle with the white shield and the Tether "T" glyph. */
export function UsdtBadge({ size = 28 }: { size?: number }) {
  return (
    <img
      src="/brand/usdt.png"
      alt="USDT"
      width={size}
      height={size}
      draggable={false}
      decoding="async"
      className="shrink-0 select-none"
      style={{ width: size, height: size }}
    />
  );
}

/** UAE flag badge — plain circular flag (like the real app). */
export function AedBadge({ size = 28 }: { size?: number }) {
  return (
    <span
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full"
      style={{ width: size, height: size }}
      aria-label="AED"
    >
      {/* UAE flag: red vertical bar + green/white/black bands */}
      <span
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, #C8102E 0%, #C8102E 25%, transparent 25%), linear-gradient(to bottom, #007A3D 0%, #007A3D 33.3%, #FFFFFF 33.3%, #FFFFFF 66.6%, #000000 66.6%, #000000 100%)",
        }}
      />
    </span>
  );
}

/** Pixel-art user avatar (lion) — circular, extracted from the real app. */
export function AvatarLion({ size = 40 }: { size?: number }) {
  return (
    <img
      src="/brand/avatar-lion-real.png"
      alt="Profile"
      width={size}
      height={size}
      draggable={false}
      className="select-none rounded-full"
      style={{ width: size, height: size }}
    />
  );
}

/** Pixel-art bear avatar (deki) — circular, extracted from the real app. */
export function AvatarBear({ size = 56 }: { size?: number }) {
  return (
    <img
      src="/brand/avatar-bear-real.png"
      alt="deki"
      width={size}
      height={size}
      draggable={false}
      className="select-none rounded-full"
      style={{ width: size, height: size }}
    />
  );
}

/** Filled gift glyph — the real app's Invite icon is a solid
    filled gift box (lucide's outline Gift does not match). */
export function GiftFilled({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      {/* lid */}
      <path d="M3.6 6.6h16.8c.44 0 .8.36.8.8v2.2a.8.8 0 0 1-.8.8H3.6a.8.8 0 0 1-.8-.8V7.4c0-.44.36-.8.8-.8Z" />
      {/* body with knocked-out vertical ribbon */}
      <mask id="rdp-gift-ribbon">
        <rect x="2.8" y="11" width="18.4" height="10" rx="1.4" fill="white" />
        <rect x="10.7" y="11" width="2.6" height="10" fill="black" />
      </mask>
      <rect x="2.8" y="11" width="18.4" height="10" rx="1.4" mask="url(#rdp-gift-ribbon)" />
      {/* ribbon stripe re-drawn in the pill background color */}
      <rect x="10.7" y="6.6" width="2.6" height="14.4" fill="var(--rdp-surface, #f2f2f4)" />
      {/* bow knobs */}
      <path d="M12 6.4 9.5 3.2c-.9-1.1-2.7-.2-2.3 1.2l.8 2H12Z" />
      <path d="M12 6.4l2.5-3.2c.9-1.1 2.7-.2 2.3 1.2l-.8 2H12Z" />
    </svg>
  );
}

/** Status text color helper — theme-aware green/orange/red. */
export function statusColor(status: string): string {
  switch (status) {
    case "Cleared":
    case "Successful":
      return "text-[var(--rdp-green)]";
    case "Authorized":
    case "Pending":
    case "Processing":
    case "Reopened":
      return "text-[var(--rdp-orange)]";
    case "Declined":
    case "Rejected":
    case "Failed":
      return "text-[var(--rdp-red)]";
    default:
      return "text-[var(--rdp-text-2)]";
  }
}

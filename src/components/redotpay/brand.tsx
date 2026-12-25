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

/** Tether (USDT) coin badge — the REAL logo, extracted 1:1 from the
    reference app (teal #009393 circle + white shield with T-and-ring,
    official Tether mark). PNG raster keeps exact app colors. */
export function UsdtBadge({ size = 28 }: { size?: number }) {
  return (
    <img
      src="/brand/usdt-logo.png"
      alt="USDT"
      width={size}
      height={size}
      draggable={false}
      decoding="async"
      className="shrink-0 select-none rounded-full"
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

/** Status text color helper — theme-aware green/orange/red. */
export function statusColor(status: string): string {
  switch (status) {
    case "Cleared":
    case "Successful":
    case "Completed":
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

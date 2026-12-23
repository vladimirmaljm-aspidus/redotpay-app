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

/** Tether (USDT) coin badge — teal circle with white ₮. */
export function UsdtBadge({ size = 28 }: { size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-bold text-white"
      style={{
        width: size,
        height: size,
        background: "#26A17B",
        fontSize: size * 0.56,
        lineHeight: 1,
      }}
      aria-label="USDT"
    >
      ₮
    </span>
  );
}

/** UAE dirham badge — UAE flag circle with "AED". */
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
      <span
        className="relative flex h-[62%] w-[62%] items-center justify-center rounded-full bg-[#1c1c1e] font-bold text-white"
        style={{ fontSize: size * 0.24, lineHeight: 1 }}
      >
        AED
      </span>
    </span>
  );
}

/** Pixel-art user avatar (lion) — circular. */
export function AvatarLion({ size = 40 }: { size?: number }) {
  return (
    <img
      src="/brand/avatar-lion.png"
      alt="Profile"
      width={size}
      height={size}
      draggable={false}
      className="select-none rounded-full"
      style={{ width: size, height: size }}
    />
  );
}

/** Pixel-art bear avatar (deki) — circular. */
export function AvatarBear({ size = 56 }: { size?: number }) {
  return (
    <img
      src="/brand/avatar-bear.png"
      alt="deki"
      width={size}
      height={size}
      draggable={false}
      className="select-none rounded-full"
      style={{ width: size, height: size }}
    />
  );
}

/** Status text color helper — theme-aware green/orange. */
export function statusColor(status: string): string {
  switch (status) {
    case "Cleared":
    case "Successful":
      return "text-[var(--rdp-green)]";
    case "Authorized":
    case "Pending":
    case "Processing":
      return "text-[var(--rdp-orange)]";
    default:
      return "text-[var(--rdp-text-2)]";
  }
}

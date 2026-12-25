"use client";

/* ============================================================
   Crypto token logos — faithful SVG reproductions of the official
   brand marks (colors 1:1), used across Assets / pickers / details.
   ============================================================ */

type LogoProps = { size?: number; className?: string };

/** Bitcoin — orange disc, white ₿ glyph. */
export function BtcLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="BTC"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#F7931A" />
      <path
        fill="#fff"
        d="M22.5 14.09c.3-2.02-1.24-3.1-3.35-3.82l.68-2.74-1.67-.41-.67 2.67c-.44-.11-.89-.21-1.34-.31l.67-2.69-1.66-.41-.69 2.73c-.36-.08-.71-.16-1.05-.25v-.01l-2.3-.57-.44 1.78s1.24.28 1.21.3c.68.17.8.61.78.97l-.78 3.14c.05.01.11.03.18.07l-.18-.04-1.1 4.4c-.08.21-.3.52-.78.4.02.02-1.21-.3-1.21-.3l-.83 1.9 2.44.61c.45.11.9.23 1.33.34l-.7 2.78 1.66.42.69-2.74c.46.12.9.23 1.34.34l-.68 2.72 1.67.42.7-2.77c2.83.54 4.97.32 5.87-2.24.72-2.06-.04-3.25-1.53-4.02 1.09-.25 1.9-.96 2.12-2.43zm-3.79 5.32c-.51 2.06-3.99.95-5.11.67l.91-3.65c1.12.28 4.73.82 4.2 2.98zm.52-5.35c-.47 1.87-3.36.87-4.43.6l.72-3.31c1.07.27 4.19.77 3.71 2.71z"
      />
    </svg>
  );
}

/** Ethereum — #627EEA disc, white diamond. */
export function EthLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="ETH"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#627EEA" />
      <path fill="#fff" fillOpacity="0.6" d="M16 5v8.1l6.9 3.1L16 5z" />
      <path fill="#fff" d="M16 5l-6.9 11.2L16 13.1V5z" />
      <path fill="#fff" fillOpacity="0.6" d="M16 21.9V27l6.9-9.6-6.9 4.5z" />
      <path fill="#fff" d="M16 27v-5.1l-6.9-4.5L16 27z" />
      <path fill="#fff" fillOpacity="0.2" d="M16 20.8l6.9-4.4-6.9-3.1v7.5z" />
      <path fill="#fff" fillOpacity="0.6" d="M9.1 16.4l6.9 4.4v-7.5l-6.9 3.1z" />
    </svg>
  );
}

/** USD Coin — #2775CA disc, white $. */
export function UsdcLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="USDC"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#2775CA" />
      <path
        fill="#fff"
        d="M20.5 18.6c0-2.3-1.4-3.1-4.2-3.4-2-.3-2.4-.8-2.4-1.7s.7-1.5 2-1.5c1.2 0 1.9.4 2.2 1.4.1.2.3.4.5.4h1.1c.3 0 .5-.2.5-.5v-.1a3.6 3.6 0 0 0-3.2-2.9v-1.7c0-.3-.2-.5-.5-.5h-1c-.3 0-.5.2-.5.5v1.7c-2 .3-3.3 1.7-3.3 3.5 0 2.2 1.3 3 4.1 3.3 1.9.3 2.5.7 2.5 1.8 0 1-.9 1.7-2.2 1.7-1.7 0-2.2-.8-2.4-1.7-.1-.3-.3-.4-.5-.4h-1.2c-.3 0-.5.2-.5.5v.1c.3 1.9 1.6 3.2 3.8 3.5v1.8c0 .3.2.5.5.5h1c.3 0 .5-.2.5-.5v-1.8c2.1-.3 3.4-1.8 3.4-3.7z"
      />
      <path
        fill="#fff"
        fillOpacity="0.35"
        d="M13.4 26.2c-3.9-1.4-5.9-5.7-4.4-9.5l.9.3c-1.2 3.3.5 7 3.8 8.1l-.3 1.1zm5.2-20.4c3.9 1.4 5.9 5.7 4.4 9.5l-.9-.3c1.2-3.3-.5-7-3.8-8.1l.3-1.1z"
      />
    </svg>
  );
}

/** Solana — black disc, tri-color bar mark. */
export function SolLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="SOL"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#000" />
      <g>
        <path
          fill="#9945FF"
          d="M10.1 11.9a.6.6 0 0 1 .6-.6h11.7a.6.6 0 0 1 .4 1l-1.9 1.9a.6.6 0 0 1-.4.2H8.8a.6.6 0 0 1-.4-1l1.7-1.5z"
        />
        <path
          fill="#14F195"
          d="M10.1 17.8a.6.6 0 0 1 .6-.6h11.7a.6.6 0 0 1 .4 1l-1.9 1.9a.6.6 0 0 1-.4.2H8.8a.6.6 0 0 1-.4-1l1.7-1.5z"
        />
        <path
          fill="#00FFA3"
          d="M10.1 20.9a.6.6 0 0 1 .6-.6h7a.6.6 0 0 1 .4 1l-1.9 1.9a.6.6 0 0 1-.4.2H9a.6.6 0 0 1-.4-1l1.5-1.5z"
        />
        <path
          fill="#14F195"
          fillOpacity="0.7"
          d="M10.1 8.8a.6.6 0 0 1 .6-.6h7a.6.6 0 0 1 .4 1l-1.9 1.9a.6.6 0 0 1-.4.2H9a.6.6 0 0 1-.4-1l1.5-1.5z"
        />
      </g>
    </svg>
  );
}

/** XRP — dark disc, white XRP mark. */
export function XrpLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="XRP"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#23292F" />
      <g fill="#fff">
        <path d="M10.2 9.5h2.6c.2 0 .4.1.5.2l2.7 2.7 2.7-2.7c.1-.1.3-.2.5-.2h2.6c.4 0 .6.5.3.8l-3.8 3.8v.1l3.8 3.8c.3.3 0 .8-.3.8h-2.6c-.2 0-.4-.1-.5-.2l-2.7-2.7-2.7 2.7c-.1.1-.3.2-.5.2h-2.6c-.4 0-.6-.5-.3-.8l3.8-3.8v-.1L9.9 10.3c-.3-.3 0-.8.3-.8z" />
        <circle cx="16" cy="22.8" r="1.6" />
      </g>
    </svg>
  );
}

/** BNB — #F0B90B disc, white diamond. */
export function BnbLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="BNB"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#F0B90B" />
      <g fill="#fff">
        <path d="M16 6.8l2.4 2.4-6 6L10 12.8 16 6.8z" />
        <path d="M20.2 11l2.4 2.4-2.4 2.4-2.4-2.4 2.4-2.4z" />
        <path d="M8.2 13.4L10.6 11l2.4 2.4-2.4 2.4-2.4-2.4z" />
        <path d="M16 13.4l2.4 2.4-6 6L10 19.4l6-6z" />
        <path d="M12.4 17.2l2.4 2.4-2.4 2.4L10 19.6l2.4-2.4z" />
        <path d="M19.6 17.2l2.4 2.4-2.4 2.4-2.4-2.4 2.4-2.4z" />
        <path d="M22 19.6l-2.4 2.4 2.4 2.4 2.4-2.4L22 19.6z" />
      </g>
    </svg>
  );
}

/** Dogecoin — #C2A633 disc, white Ð. */
export function DogeLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="DOGE"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#C2A633" />
      <path
        fill="#fff"
        d="M13 8.5h3.3c.2 0 .4.1.4.3v3.2h2.2c.2 0 .4.2.4.4v1.5c0 .2-.2.4-.4.4h-2.2v6.5c0 .2-.2.4-.4.4h-1.7c-.2 0-.4-.2-.4-.4l-.1-1c-.1-1.2-1-2-2.5-2.2l-.3-.1v-1.7c0-.2.2-.4.4-.4h2.4v-3.2H13c-.2 0-.4-.1-.4-.3V8.8c0-.2.2-.3.4-.3zM6.8 13.9h3.2c.2 0 .4.2.4.4v1.3c0 .2-.2.4-.4.4H6.8c-.2 0-.4-.2-.4-.4v-1.3c0-.2.2-.4.4-.4zM21.9 13.9h3.2c.2 0 .4.2.4.4v1.3c0 .2-.2.4-.4.4h-3.2c-.2 0-.4-.2-.4-.4v-1.3c0-.2.2-.4.4-.4z"
      />
    </svg>
  );
}

/** TRON — #EF0027 disc, white geometric T-mark. */
export function TrxLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="TRX"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#EF0027" />
      <path
        fill="#fff"
        d="M9.5 10.2l13.2 1.7c.4.1.5.6.2.9l-9.4 8.9c-.3.3-.8.1-.9-.3L9 11c-.1-.4.1-.8.5-.8zm1.9 2l2.1 7.1 6-5.7-8.1-1.4z"
      />
    </svg>
  );
}

/** Litecoin — #345D9D disc, white Ł. */
export function LtcLogo({ size = 28, className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-label="LTC"
      role="img"
    >
      <circle cx="16" cy="16" r="16" fill="#345D9D" />
      <path
        fill="#fff"
        d="M14.6 8h4.1l-1.4 5.3 1.6-.4-.4 1.8-1.6.5-.7 2.6h6l-.6 2.4h-9.7l1-3.7-1.7.5.4-1.8 1.7-.5L14.6 8z"
      />
    </svg>
  );
}

/* ---------- Fiat currency badges (circular flags) ---------- */

/** US Dollar — simplified circular US flag. */
export function UsdBadge({ size = 28, className }: LogoProps) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${className ?? ""}`}
      style={{ width: size, height: size }}
      aria-label="USD"
    >
      <svg viewBox="0 0 32 32" width={size} height={size}>
        <rect width="32" height="32" fill="#B22234" />
        {[1, 3, 5, 7, 9, 11, 13].map((i) => (
          <rect key={i} y={(i * 32) / 14} width="32" height={32 / 14} fill="#fff" />
        ))}
        <rect width="18" height={18 * 7 / 13} fill="#3C3B6E" />
      </svg>
    </span>
  );
}

/** Euro — EU blue disc with €. */
export function EurBadge({ size = 28, className }: LogoProps) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${className ?? ""}`}
      style={{ width: size, height: size }}
      aria-label="EUR"
    >
      <svg viewBox="0 0 32 32" width={size} height={size}>
        <circle cx="16" cy="16" r="16" fill="#003399" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (Math.PI / 6) * i - Math.PI / 2;
          return (
            <path
              key={i}
              d="M0,-1 L0.24,-0.32 L0.95,-0.31 L0.38,0.12 L0.59,0.81 L0,0.4 L-0.59,0.81 L-0.38,0.12 L-0.95,-0.31 L-0.24,-0.32 Z"
              fill="#FFCC00"
              transform={`translate(${(16 + 10.2 * Math.cos(a)).toFixed(2)} ${(16 + 10.2 * Math.sin(a)).toFixed(2)}) scale(1.25)`}
            />
          );
        })}
      </svg>
    </span>
  );
}

/** British Pound — simplified circular Union Jack. */
export function GbpBadge({ size = 28, className }: LogoProps) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${className ?? ""}`}
      style={{ width: size, height: size }}
      aria-label="GBP"
    >
      <svg viewBox="0 0 32 32" width={size} height={size}>
        <rect width="32" height="32" fill="#012169" />
        <path d="M0 0l32 32M32 0L0 32" stroke="#fff" strokeWidth="6" />
        <path d="M0 0l32 32M32 0L0 32" stroke="#C8102E" strokeWidth="3.4" />
        <path d="M16 0v32M0 16h32" stroke="#fff" strokeWidth="10" />
        <path d="M16 0v32M0 16h32" stroke="#C8102E" strokeWidth="6" />
      </svg>
    </span>
  );
}

/** Saudi Riyal — green disc. */
export function SarBadge({ size = 28, className }: LogoProps) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${className ?? ""}`}
      style={{ width: size, height: size }}
      aria-label="SAR"
    >
      <svg viewBox="0 0 32 32" width={size} height={size}>
        <rect width="32" height="32" fill="#006C35" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#fff"
          fontFamily="Georgia, serif"
        >
          SAR
        </text>
      </svg>
    </span>
  );
}

/* ---------- Dispatcher by symbol ---------- */

const LOGOS: Record<
  string,
  (p: LogoProps) => React.ReactNode
> = {
  BTC: BtcLogo,
  ETH: EthLogo,
  USDC: UsdcLogo,
  SOL: SolLogo,
  XRP: XrpLogo,
  BNB: BnbLogo,
  DOGE: DogeLogo,
  TRX: TrxLogo,
  LTC: LtcLogo,
};

/** Render the right logo for a token symbol. */
export function TokenLogo({
  symbol,
  size = 40,
}: {
  symbol: string;
  size?: number;
}) {
  const Comp = LOGOS[symbol];
  if (Comp) return <Comp size={size} />;
  return (
    <span
      className="flex items-center justify-center rounded-full bg-[var(--rdp-surface-2)] text-[11px] font-bold text-[var(--rdp-text-2)]"
      style={{ width: size, height: size }}
      aria-label={symbol}
    >
      {symbol.slice(0, 3)}
    </span>
  );
}

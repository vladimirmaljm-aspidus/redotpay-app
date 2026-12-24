"use client";

import { useMemo } from "react";
import QRCode from "qrcode";

/* ============================================================
   RoundedQR — renders a QR code in the exact style of the
   official RedotPay app: rounded dot modules, the three finder
   patterns drawn as large black circles containing white
   diamonds, and a red RedotPay badge in the center.
   ============================================================ */

interface RoundedQRProps {
  value: string;
  /** Rendered size in px. */
  size?: number;
  /** Padding (quiet zone) in modules — 3+ keeps it scannable. */
  margin?: number;
  className?: string;
}

export function RoundedQR({
  value,
  size = 196,
  margin = 2.5,
  className,
}: RoundedQRProps) {
  const qr = useMemo(() => {
    try {
      return QRCode.create(value, { errorCorrectionLevel: "M" });
    } catch {
      return null;
    }
  }, [value]);

  if (!qr) return null;

  const n = qr.modules.size;
  const data = qr.modules.data as unknown as Uint8Array;
  const total = n + margin * 2;

  // 7×7 finder zones at three corners — replaced by custom circles.
  const inFinder = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);

  const dots: { x: number; y: number }[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (data[y * n + x] && !inFinder(x, y)) dots.push({ x, y });
    }
  }

  const finders = [
    { cx: 3.5, cy: 3.5 },
    { cx: n - 3.5, cy: 3.5 },
    { cx: 3.5, cy: n - 3.5 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox={`${-margin} ${-margin} ${total} ${total}`}
      className={className}
      role="img"
      aria-label="QR code"
      shapeRendering="geometricPrecision"
    >
      {/* Quiet zone */}
      <rect x={-margin} y={-margin} width={total} height={total} fill="#FFFFFF" />
      {/* Rounded data modules */}
      {dots.map(({ x, y }, i) => (
        <rect
          key={i}
          x={x + 0.09}
          y={y + 0.09}
          width={0.82}
          height={0.82}
          rx={0.3}
          fill="#000000"
        />
      ))}
      {/* Finder patterns: large black circle containing a white diamond */}
      {finders.map(({ cx, cy }, i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={3.4} fill="#000000" />
          <rect
            x={cx - 1.75}
            y={cy - 1.75}
            width={3.5}
            height={3.5}
            fill="#FFFFFF"
            transform={`rotate(45 ${cx} ${cy})`}
            rx={0.4}
          />
        </g>
      ))}
    </svg>
  );
}

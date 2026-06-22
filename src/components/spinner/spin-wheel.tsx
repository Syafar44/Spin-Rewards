"use client";

import { motion, type MotionValue } from "motion/react";

import { cn } from "@/lib/utils";
import type { RarityTier } from "@/lib/types";

export interface WheelSegment {
  id: number;
  label: string;
  tier: RarityTier;
}

const TIER_FILL: Record<RarityTier, { fill: string; text: string }> = {
  common: { fill: "#bae6fd", text: "#075985" },
  rare: { fill: "#ddd6fe", text: "#5b21b6" },
  epic: { fill: "#f5d0fe", text: "#86198f" },
  legendary: { fill: "#fde68a", text: "#92400e" },
};

const VIEW = 200;
const CENTER = VIEW / 2;
const RADIUS = 98;

function pointAt(radius: number, deg: number): [number, number] {
  // Sudut diukur searah jarum jam dari atas (jam 12).
  const rad = (deg * Math.PI) / 180;
  return [CENTER + radius * Math.sin(rad), CENTER - radius * Math.cos(rad)];
}

function truncate(text: string, max = 12): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

interface SpinWheelProps {
  segments: WheelSegment[];
  rotate: MotionValue<number>;
  size?: number;
  className?: string;
}

export function SpinWheel({
  segments,
  rotate,
  size = 320,
  className,
}: SpinWheelProps) {
  const n = Math.max(segments.length, 1);
  const seg = 360 / n;

  // Penyesuaian otomatis biar nama panjang & banyak hadiah tetap rapi.
  const showLabels = n <= 20;
  const fontSize = n <= 8 ? 7.5 : n <= 12 ? 6.5 : n <= 16 ? 5.5 : 5;
  const maxChars = n <= 6 ? 14 : n <= 10 ? 11 : n <= 14 ? 9 : 7;
  const strokeW = n <= 12 ? 2.5 : n <= 18 ? 1.6 : 1.1;
  const labelRadius = RADIUS * 0.6;

  return (
    <div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
    >
      {/* Cincin luar */}
      <div className="absolute inset-0 rounded-full bg-white p-2 shadow-[0_18px_50px_-12px_rgba(124,182,245,0.6)] ring-4 ring-primary/20">
        <motion.svg
          viewBox={`0 0 ${VIEW} ${VIEW}`}
          className="size-full"
          style={{ rotate }}
        >
          {segments.map((segment, i) => {
            const start = i * seg;
            const end = (i + 1) * seg;
            const mid = start + seg / 2;
            const [x1, y1] = pointAt(RADIUS, start);
            const [x2, y2] = pointAt(RADIUS, end);
            const largeArc = seg > 180 ? 1 : 0;
            const d = `M ${CENTER} ${CENTER} L ${x1} ${y1} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${x2} ${y2} Z`;
            const [lx, ly] = pointAt(labelRadius, mid);
            // Label radial (sepanjang jari-jari); dibalik di paruh kiri biar
            // tidak terbaca terbalik.
            const flip = mid > 180;
            const labelRotation = flip ? mid + 90 : mid - 90;
            const colors = TIER_FILL[segment.tier];

            return (
              <g key={segment.id}>
                <path
                  d={d}
                  fill={colors.fill}
                  fillOpacity={i % 2 === 0 ? 1 : 0.82}
                  stroke="#ffffff"
                  strokeWidth={strokeW}
                  strokeLinejoin="round"
                />
                {showLabels && (
                  <text
                    x={lx}
                    y={ly}
                    fill={colors.text}
                    fontSize={fontSize}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="central"
                    transform={`rotate(${labelRotation} ${lx} ${ly})`}
                  >
                    {truncate(segment.label, maxChars)}
                  </text>
                )}
              </g>
            );
          })}
        </motion.svg>
      </div>

      {/* Hub tengah (tidak ikut berputar) */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 grid size-[22%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-white bg-primary text-primary-foreground shadow-lg">
        <span className="font-heading text-xs font-bold tracking-wide">
          SPIN
        </span>
      </div>

      {/* Pointer di atas (tidak ikut berputar) */}
      <div className="absolute top-[-2px] left-1/2 z-10 -translate-x-1/2 drop-shadow-md">
        <div
          className="size-0 border-x-[12px] border-t-[20px] border-x-transparent"
          style={{ borderTopColor: "var(--primary)" }}
        />
      </div>
    </div>
  );
}

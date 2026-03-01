import { useEffect, useState } from "react";

interface HolographicRingProps {
  size: number;
  className?: string;
  segments?: number;
  gapDegrees?: number;
  thickness?: number;
  reverse?: boolean;
}

export function HolographicRing({
  size,
  className = "",
  segments = 8,
  gapDegrees = 10,
  thickness = 2,
  reverse = false,
}: HolographicRingProps) {
  const radius = size / 2 - thickness;
  const circumference = 2 * Math.PI * radius;
  const segmentLength = (360 - segments * gapDegrees) / segments;
  const dashArray = `${(segmentLength / 360) * circumference} ${(gapDegrees / 360) * circumference}`;

  return (
    <svg
      width={size}
      height={size}
      className={`${reverse ? "rotate-arc-reverse" : "rotate-arc"} ${className}`}
      style={{ position: "absolute" }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="url(#ringGradient)"
        strokeWidth={thickness}
        strokeDasharray={dashArray}
        strokeLinecap="round"
        className="drop-shadow-[0_0_8px_hsl(var(--glow-primary))]"
      />
      <defs>
        <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(195 100% 50%)" />
          <stop offset="50%" stopColor="hsl(180 100% 40%)" />
          <stop offset="100%" stopColor="hsl(195 100% 50%)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

import { useEffect, useState } from "react";

interface VoiceWaveProps {
  isActive: boolean;
  bars?: number;
}

export function VoiceWave({ isActive, bars = 12 }: VoiceWaveProps) {
  const [heights, setHeights] = useState<number[]>(Array(bars).fill(20));

  useEffect(() => {
    if (!isActive) {
      setHeights(Array(bars).fill(20));
      return;
    }

    const interval = setInterval(() => {
      setHeights(
        Array(bars)
          .fill(0)
          .map(() => Math.random() * 60 + 20)
      );
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, bars]);

  return (
    <div className="flex items-center justify-center gap-1 h-20">
      {heights.map((height, i) => (
        <div
          key={i}
          className="w-1 bg-gradient-to-t from-primary/50 to-primary rounded-full transition-all duration-100"
          style={{
            height: `${height}%`,
            boxShadow: "0 0 10px hsl(var(--glow-primary) / 0.5)",
          }}
        />
      ))}
    </div>
  );
}

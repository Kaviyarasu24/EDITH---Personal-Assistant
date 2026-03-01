interface StatusIndicatorProps {
  label: string;
  value: string | number;
  status?: "normal" | "warning" | "critical" | "success";
  unit?: string;
}

export function StatusIndicator({
  label,
  value,
  status = "normal",
  unit,
}: StatusIndicatorProps) {
  const statusColors = {
    normal: "text-primary",
    warning: "text-warning",
    critical: "text-destructive",
    success: "text-success",
  };

  const glowColors = {
    normal: "shadow-[0_0_10px_hsl(var(--glow-primary)/0.5)]",
    warning: "shadow-[0_0_10px_hsl(var(--warning)/0.5)]",
    critical: "shadow-[0_0_10px_hsl(var(--destructive)/0.5)]",
    success: "shadow-[0_0_10px_hsl(var(--success)/0.5)]",
  };

  return (
    <div className="flex items-center justify-between py-2 border-b border-primary/10 last:border-0">
      <span className="font-body text-sm text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
      <span
        className={`font-display text-lg ${statusColors[status]} ${glowColors[status]}`}
      >
        {value}
        {unit && <span className="text-xs ml-1 opacity-70">{unit}</span>}
      </span>
    </div>
  );
}

import { ReactNode } from "react";

interface DataPanelProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function DataPanel({ title, children, className = "" }: DataPanelProps) {
  return (
    <div
      className={`relative border border-primary/30 bg-card/50 backdrop-blur-sm p-4 glow-border ${className}`}
    >
      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />

      <h3 className="font-display text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
        <span className="w-2 h-2 bg-primary rounded-full animate-glow-pulse" />
        {title}
      </h3>
      <div className="font-body text-foreground/80">{children}</div>
    </div>
  );
}

import { useState, KeyboardEvent } from "react";
import { Mic, Send } from "lucide-react";

interface CommandInputProps {
  onSubmit: (command: string) => void;
  isListening?: boolean;
  onMicClick?: () => void;
}

export function CommandInput({
  onSubmit,
  isListening = false,
  onMicClick,
}: CommandInputProps) {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    if (input.trim()) {
      onSubmit(input.trim());
      setInput("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 group">
      <div className="flex items-center gap-2 border border-primary/30 bg-card/80 backdrop-blur-sm p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 glow-border">
        <div className="flex items-center gap-2">
          <span className="font-display text-primary text-xs">{">"}</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Command..."
            className="w-40 bg-transparent border-none outline-none font-body text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <button
          onClick={onMicClick}
          className={`p-1.5 rounded-full transition-all ${
            isListening
              ? "bg-primary text-primary-foreground animate-glow-pulse"
              : "bg-muted/50 text-muted-foreground hover:bg-primary/20 hover:text-primary"
          }`}
        >
          <Mic className="w-4 h-4" />
        </button>

        <button
          onClick={handleSubmit}
          className="p-1.5 rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

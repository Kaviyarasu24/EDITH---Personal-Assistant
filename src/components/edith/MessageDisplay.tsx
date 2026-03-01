import { useEffect, useState } from "react";
interface Message {
  id: string;
  type: "user" | "edith";
  content: string;
  timestamp: Date;
  duration?: number;
}
interface MessageDisplayProps {
  messages: Message[];
}
export function MessageDisplay({
  messages
}: MessageDisplayProps) {
  const [displayedMessages, setDisplayedMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  useEffect(() => {
    if (messages.length > displayedMessages.length) {
      const newMessage = messages[messages.length - 1];
      if (newMessage.type === "edith") {
        setIsTyping(true);
        let index = 0;
        const text = newMessage.content;
        // Calculate typing speed to match speech duration
        const duration = newMessage.duration || 3; // Default 3 seconds if not provided
        const typingSpeed = (duration * 1000) / text.length;
        
        const typeInterval = setInterval(() => {
          if (index <= text.length) {
            setTypingText(text.slice(0, index));
            index++;
          } else {
            clearInterval(typeInterval);
            setIsTyping(false);
            setDisplayedMessages(messages);
            setTypingText("");
          }
        }, typingSpeed);
        return () => clearInterval(typeInterval);
      } else {
        setDisplayedMessages(messages);
      }
    }
  }, [messages]);
  const visibleMessages = displayedMessages.slice(-5);
  return <div className="space-y-3 max-h-60 overflow-hidden">
      {visibleMessages.map(msg => <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
          
        </div>)}

      {isTyping && <div className="flex justify-start">
          <div className="max-w-[80%] p-3 bg-card/80 border-l-2 border-glow-secondary">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-display text-xs text-primary uppercase tracking-wider">
                E.D.I.T.H.
              </span>
            </div>
            <p className="font-body text-foreground/90">
              {typingText}
              <span className="cursor-blink">|</span>
            </p>
          </div>
        </div>}
    </div>;
}
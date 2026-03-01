import { useState, useEffect } from "react";
import { EdithCore } from "@/components/edith/EdithCore";
import { CommandInput } from "@/components/edith/CommandInput";
import { MessageDisplay } from "@/components/edith/MessageDisplay";
import { Clock } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "edith";
  content: string;
  timestamp: Date;
  duration?: number;  // Speech duration in seconds
}

export default function Index() {
  const [isActive, setIsActive] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const speakText = async (text: string) => {
    try {
      await fetch('http://localhost:8000/speak', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });
    } catch (error) {
      console.error('Error speaking text:', error);
    }
  };

  const handleCommand = async (command: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: command,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsProcessing(true);

    try {
      // Call backend API to get response
      const response = await fetch('http://localhost:8000/command', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ command }),
      });

      const data = await response.json();

      const edithMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "edith",
        content: data.response,
        timestamp: new Date(),
        duration: data.duration,
      };
      setMessages((prev) => [...prev, edithMessage]);
      
      // Wait for speech to complete before allowing next command
      await new Promise(resolve => setTimeout(resolve, (data.duration || 3) * 1000));
    } catch (error) {
      console.error('Error processing command:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "edith",
        content: "Error connecting to backend. Please ensure the server is running.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      // Speak the error message
      speakText(errorMessage.content);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMicClick = async () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setIsProcessing(true);

    try {
      // Call backend to listen for voice command and process it
      const response = await fetch('http://localhost:8000/voice-command', {
        method: 'POST',
      });

      const data = await response.json();

      if (data.status === 'success' && data.command) {
        // Add user's spoken command
        const userMessage: Message = {
          id: Date.now().toString(),
          type: "user",
          content: data.command,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMessage]);

        // Add EDITH's response
        const edithMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: "edith",
          content: data.response,
          timestamp: new Date(),
          duration: data.duration,
        };
        setMessages((prev) => [...prev, edithMessage]);
        
        // Wait for speech to complete
        await new Promise(resolve => setTimeout(resolve, (data.duration || 3) * 1000));
      } else if (data.status === 'no_speech') {
        // Show notification that no speech was detected
        const errorMessage: Message = {
          id: Date.now().toString(),
          type: "edith",
          content: data.response || "No speech detected. Please try again.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
        // Speak the message
        speakText(errorMessage.content);
      }
    } catch (error) {
      console.error('Error processing voice command:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        type: "edith",
        content: "Error processing voice command. Please ensure the backend is running.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      // Speak the error message
      speakText(errorMessage.content);
    } finally {
      setIsListening(false);
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background grid-bg hex-pattern relative overflow-hidden flex flex-col items-center justify-center">
      {/* Time display */}
      <div className="absolute top-6 right-6 flex items-center gap-2 text-primary">
        <Clock className="w-4 h-4" />
        <span className="font-display text-lg tracking-wider glow-text">
          {currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </span>
      </div>

      {/* Center - EDITH Core */}
      <div className="flex flex-col items-center gap-8">
        <EdithCore isActive={isActive} isProcessing={isProcessing} />

        {/* Message Display */}
        <div className="w-full max-w-xl px-4">
          <MessageDisplay messages={messages} />
        </div>

        {/* Command Input */}
        <div className="w-full max-w-xl px-4">
          <CommandInput
            onSubmit={handleCommand}
            isListening={isListening}
            onMicClick={handleMicClick}
          />
        </div>
      </div>
    </div>
  );
}

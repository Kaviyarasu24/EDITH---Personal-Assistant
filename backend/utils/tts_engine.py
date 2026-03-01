import pyttsx3
import threading

class JarvisVoice:
    """
    Text-to-Speech engine with Jarvis-like voice configuration
    """
    _instance = None
    _lock = threading.Lock()
    
    def __new__(cls):
        if cls._instance is None:
            with cls._lock:
                if cls._instance is None:
                    cls._instance = super().__new__(cls)
                    cls._instance._initialize_engine()
        return cls._instance
    
    def _initialize_engine(self):
        """Initialize the TTS engine with Jarvis-like settings"""
        self.speak_lock = threading.Lock()
        
    def _get_engine(self):
        """Get a new engine instance for each thread"""
        engine = pyttsx3.init()
        
        # Get available voices
        voices = engine.getProperty('voices')
        
        # Try to find a male voice (Jarvis-like)
        male_voice = None
        for voice in voices:
            if 'male' in voice.name.lower() and 'female' not in voice.name.lower():
                male_voice = voice
                break
        
        # If male voice found, set it; otherwise use first available
        if male_voice:
            engine.setProperty('voice', male_voice.id)
        elif len(voices) > 0:
            # On Windows, usually voice[0] is male (David) and voice[1] is female (Zira)
            engine.setProperty('voice', voices[0].id)
        
        # Set voice properties for Jarvis-like sound
        # Rate: Speaking speed (default is 200)
        engine.setProperty('rate', 165)  # Slightly slower for clarity
        
        # Volume: 0.0 to 1.0
        engine.setProperty('volume', 0.9)
        
        return engine
    
    def speak(self, text: str, async_mode: bool = True):
        """
        Speak the given text
        
        Args:
            text: The text to speak
            async_mode: If True, speak in background thread (non-blocking)
        """
        if async_mode:
            # Run in separate thread to avoid blocking
            thread = threading.Thread(target=self._speak_sync, args=(text,))
            thread.daemon = True
            thread.start()
        else:
            self._speak_sync(text)
    
    def _speak_sync(self, text: str):
        """Internal method to speak text synchronously"""
        with self.speak_lock:
            try:
                engine = self._get_engine()
                engine.say(text)
                engine.runAndWait()
                engine.stop()
            except Exception as e:
                print(f"Error speaking text: {e}")

# Global instance
_jarvis_voice = None

def get_voice_engine():
    """Get or create the global voice engine instance"""
    global _jarvis_voice
    if _jarvis_voice is None:
        _jarvis_voice = JarvisVoice()
    return _jarvis_voice

def speak_text(text: str, async_mode: bool = True):
    """
    Main function to speak text with Jarvis-like voice
    
    Args:
        text: The text to speak
        async_mode: If True, speak in background (non-blocking)
    """
    engine = get_voice_engine()
    engine.speak(text, async_mode)

if __name__ == "__main__":
    # Test the voice engine
    print("Testing Jarvis voice...")
    speak_text("Systems initialized. E.D.I.T.H. online and ready for your commands.", async_mode=False)
    speak_text("Hello! I'm E.D.I.T.H. - Even Dead, I'm The Hero. How may I assist you today?", async_mode=False)

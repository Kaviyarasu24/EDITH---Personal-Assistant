import speech_recognition as sr
import threading

class SpeechRecognizer:
    """
    Speech-to-Text engine using Google Speech Recognition
    """
    _instance = None
    _lock = threading.Lock()
    
    def __new__(cls):
        if cls._instance is None:
            with cls._lock:
                if cls._instance is None:
                    cls._instance = super().__new__(cls)
                    cls._instance._initialize_recognizer()
        return cls._instance
    
    def _initialize_recognizer(self):
        """Initialize the speech recognizer"""
        self.recognizer = sr.Recognizer()
        # Adjust for ambient noise
        self.recognizer.energy_threshold = 4000
        self.recognizer.dynamic_energy_threshold = True
        self.recognizer.pause_threshold = 0.8
    
    def listen(self, timeout: int = 5, phrase_time_limit: int = 10, offline: bool = False) -> str:
        """
        Listen for speech from microphone and convert to text
        
        Args:
            timeout: Maximum seconds to wait for speech to start
            phrase_time_limit: Maximum seconds for the phrase
            offline: Use offline recognition (PocketSphinx) if True
            
        Returns:
            Recognized text or empty string if no speech detected
        """
        try:
            with sr.Microphone() as source:
                print("Listening for command...")
                # Adjust for ambient noise
                self.recognizer.adjust_for_ambient_noise(source, duration=0.5)
                
                # Listen for audio
                audio = self.recognizer.listen(
                    source,
                    timeout=timeout,
                    phrase_time_limit=phrase_time_limit
                )
                
                print("Processing speech...")
                if offline:
                    # Recognize speech using PocketSphinx (offline)
                    try:
                        text = self.recognizer.recognize_sphinx(audio)
                        print(f"Recognized (offline): {text}")
                        return text
                    except sr.RequestError as e:
                        print(f"PocketSphinx error: {e}")
                        return ""
                else:
                    # Recognize speech using Google Speech Recognition (online)
                    text = self.recognizer.recognize_google(audio)
                    print(f"Recognized: {text}")
                    return text
                
        except sr.WaitTimeoutError:
            print("No speech detected (timeout)")
            return ""
        except sr.UnknownValueError:
            print("Could not understand audio")
            return ""
        except sr.RequestError as e:
            print(f"Could not request results from speech recognition service; {e}")
            return ""
        except Exception as e:
            print(f"Error during speech recognition: {e}")
            return ""

# Global instance
_speech_recognizer = None

def get_recognizer():
    """Get or create the global speech recognizer instance"""
    global _speech_recognizer
    if _speech_recognizer is None:
        _speech_recognizer = SpeechRecognizer()
    return _speech_recognizer

def listen_and_recognize(timeout: int = 5, phrase_time_limit: int = 10, offline: bool = False) -> str:
    """
    Main function to listen for speech and return recognized text
    
    Args:
        timeout: Maximum seconds to wait for speech to start
        phrase_time_limit: Maximum seconds for the phrase
        offline: Use offline recognition (PocketSphinx) if True
        
    Returns:
        Recognized text or empty string if no speech detected
    """
    recognizer = get_recognizer()
    return recognizer.listen(timeout, phrase_time_limit, offline)

if __name__ == "__main__":
    # Test the speech recognizer
    print("Testing speech recognition...")
    print("Say something!")
    mode = input("Use offline recognition? (y/n): ").strip().lower()
    offline = mode == 'y'
    text = listen_and_recognize(offline=offline)
    if text:
        print(f"You said: {text}")
    else:
        print("No speech detected")
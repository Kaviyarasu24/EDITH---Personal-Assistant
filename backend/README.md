# EDITH Backend

Python FastAPI backend for EDITH Personal Assistant.

## Features

- 🔊 Text-to-Speech (JARVIS-like voice)
- 🎤 Speech-to-Text recognition
- 🧠 Command processing
- ⚡ Fast API endpoints
- 🔌 CORS enabled

## Installation

```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
.\venv\Scripts\activate

# Activate (Linux/Mac)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

## Running

```bash
python main.py
```

Server runs on: `http://localhost:8000`

API docs: `http://localhost:8000/docs`

## API Endpoints

### POST /command
Process text command and speak response
```json
{
  "command": "hello"
}
```

### POST /voice-command
Listen, recognize, process, and respond with voice
```json
Response: {
  "status": "success",
  "command": "recognized text",
  "response": "EDITH's response",
  "duration": 3.5
}
```

### POST /speak
Speak given text
```json
{
  "text": "Hello, I am EDITH"
}
```

### POST /listen
Listen and return transcribed text
```json
Response: {
  "status": "success",
  "text": "transcribed text",
  "message": "Voice command recognized successfully"
}
```

## Dependencies

- **FastAPI** - Web framework
- **Uvicorn** - ASGI server
- **pyttsx3** - Text-to-speech
- **SpeechRecognition** - Speech-to-text
- **PyAudio** - Audio I/O

## Adding New Commands

Edit `main.py` and add to `get_response()` function:

```python
def get_response(command: str) -> str:
    command_lower = command.lower()
    
    if "your_command" in command_lower:
        return "Your response here"
    # ... existing commands
```

## Voice Configuration

### TTS Settings
Edit `utils/tts_engine.py`:
```python
engine.setProperty('rate', 165)    # Speed
engine.setProperty('volume', 0.9)  # Volume
```

### STT Settings
Edit `utils/stt_engine.py`:
```python
timeout=5              # Max wait time
phrase_time_limit=10   # Max phrase duration
```

## Troubleshooting

### PyAudio won't install
```bash
pip install pipwin
pipwin install pyaudio
```

### Microphone not detected
- Check system microphone permissions
- Verify default microphone in system settings

### Voice not working
- Ensure audio output device is connected
- Check system volume settings

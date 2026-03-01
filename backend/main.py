from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from datetime import datetime
from utils.tts_engine import speak_text
from utils.stt_engine import listen_and_recognize
import threading

app = FastAPI(title="EDITH Backend API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CommandRequest(BaseModel):
    command: str

class CommandResponse(BaseModel):
    status: str
    response: str
    duration: float  # Speech duration in seconds

class ListenResponse(BaseModel):
    status: str
    text: str
    message: str

class SpeakRequest(BaseModel):
    text: str

class SpeakResponse(BaseModel):
    status: str
    message: str

def calculate_speech_duration(text: str) -> float:
    """Calculate estimated speech duration based on text length and speaking rate"""
    # Speaking rate is 165 words per minute
    # Average word length is ~5 characters
    words = len(text) / 5
    duration = (words / 165) * 60
    # Add a small buffer for natural pauses
    return duration + 0.5

def greet():
    """Greet function for EDITH"""
    hour = datetime.now().hour
    if hour < 12:
        greeting = "Good morning"
    elif hour < 18:
        greeting = "Good afternoon"
    else:
        greeting = "Good evening"
    return f"{greeting}! I'm EDITH. How may I assist you today?"

def get_response(command: str) -> str:
    """Process command and return appropriate response"""
    command_lower = command.lower()
    
    if "hello" in command_lower or "hi" in command_lower or "hey" in command_lower:
        return greet()
    elif "status" in command_lower:
        return "All systems are operational. Neural network is running at optimal capacity."
    elif "weather" in command_lower:
        return "Current conditions show clear skies with a temperature of 72 degrees Fahrenheit. Perfect conditions for any outdoor operations."
    elif "time" in command_lower:
        current_time = datetime.now().strftime("%I:%M %p")
        return f"Current time is {current_time}. All temporal sensors are calibrated."
    elif "help" in command_lower:
        return "I can assist with system diagnostics, information retrieval, security protocols, and general queries. What would you like to explore?"
    else:
        return "Understood. How may I assist you further?"

@app.get("/")
async def root():
    return {"status": "online", "message": "EDITH Backend API is running"}

@app.post("/command", response_model=CommandResponse)
async def process_command(request: CommandRequest):
    """
    Process command and return response with speech
    """
    try:
        response_text = get_response(request.command)
        speech_duration = calculate_speech_duration(response_text)
        
        # Speak in background thread
        threading.Thread(target=speak_text, args=(response_text, False), daemon=True).start()
        
        return CommandResponse(status="success", response=response_text, duration=speech_duration)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/speak", response_model=SpeakResponse)
async def speak(request: SpeakRequest):
    """
    Speak the given text using Jarvis-like voice
    """
    try:
        # Speak in background thread
        threading.Thread(target=speak_text, args=(request.text, False), daemon=True).start()
        return SpeakResponse(status="success", message="Text spoken successfully")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/listen", response_model=ListenResponse)
async def listen_for_command():
    """
    Listen for voice command using speech recognition
    """
    try:
        recognized_text = listen_and_recognize()
        
        if recognized_text:
            return ListenResponse(
                status="success",
                text=recognized_text,
                message="Voice command recognized successfully"
            )
        else:
            return ListenResponse(
                status="no_speech",
                text="",
                message="No speech detected. Please try again."
            )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/voice-command")
async def process_voice_command():
    """
    Listen for voice command and process it with response
    """
    try:
        # Listen for voice command
        recognized_text = listen_and_recognize()
        
        if not recognized_text:
            return {
                "status": "no_speech",
                "command": "",
                "response": "No speech detected. Please try again.",
                "duration": 2.0
            }
        
        # Process the command
        response_text = get_response(recognized_text)
        speech_duration = calculate_speech_duration(response_text)
        
        # Speak the response in background
        threading.Thread(target=speak_text, args=(response_text, False), daemon=True).start()
        
        return {
            "status": "success",
            "command": recognized_text,
            "response": response_text,
            "duration": speech_duration
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

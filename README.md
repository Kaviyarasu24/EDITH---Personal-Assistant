# EDITH - Personal AI Assistant

**E**ven **D**ead, **I**'m **T**he **H**ero - A modern, voice-enabled AI personal assistant with a stunning holographic UI interface and Python backend.

![EDITH Interface](https://img.shields.io/badge/Status-Active-success)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![React](https://img.shields.io/badge/React-18+-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Latest-green)

## ✨ Features

- 🎤 **Voice Recognition** - Speak commands naturally using speech-to-text
- 🔊 **Voice Response** - JARVIS-like voice responses using text-to-speech
- 🎨 **Holographic UI** - Beautiful, futuristic interface with animated rings
- 🧠 **Smart Commands** - Greeting, time, weather, status, and help commands
- ⚡ **Real-time Processing** - Instant command processing with Python backend
- 🌐 **REST API** - Clean FastAPI backend with CORS support

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **Python** 3.8 or higher
- **Microphone** for voice input

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Kaviyarasu24/EDITH-Personal-Assistant-.git
cd EDITH-Personal-Assistant-
```

2. **Install Frontend Dependencies**
```bash
npm install
```

3. **Install Backend Dependencies**
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On Linux/Mac
pip install -r requirements.txt
cd ..
```

### Running the Application

**Option 1: Run Everything Together**
```powershell
.\start-edith.ps1
```

**Option 2: Run Separately**

Terminal 1 - Backend:
```powershell
cd backend
.\venv\Scripts\python.exe main.py
```

Terminal 2 - Frontend:
```powershell
npm run dev
```

Then open: **http://localhost:5173**

## 🎮 Usage

### Text Commands
Type in the command input box (bottom right):
- `hello` / `hi` / `hey` - Greeting based on time of day
- `status` - Check system status
- `weather` - Get weather information
- `time` - Get current time
- `help` - List available commands

### Voice Commands
1. Click the **microphone icon** 🎤
2. Wait for it to activate (turns blue)
3. Speak your command clearly
4. EDITH will transcribe, process, and respond with voice

## 📁 Project Structure

```
EDITH-Personal-Assistant-/
├── backend/                    # Python FastAPI backend
│   ├── utils/
│   │   ├── tts_engine.py      # Text-to-speech engine
│   │   └── stt_engine.py      # Speech-to-text engine
│   ├── main.py                # API endpoints
│   └── requirements.txt       # Python dependencies
│
├── src/
│   ├── components/
│   │   ├── edith/            # EDITH-specific components
│   │   │   ├── EdithCore.tsx # Main holographic interface
│   │   │   ├── CommandInput.tsx
│   │   │   ├── MessageDisplay.tsx
│   │   │   └── ...
│   │   └── ui/               # Reusable UI components
│   ├── pages/
│   │   └── Index.tsx         # Main page
│   └── ...
│
├── public/                   # Static assets
├── start-edith.ps1          # Complete system launcher
└── ...
```

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** - Lightning fast build tool
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful component library
- **Radix UI** - Accessible primitives

### Backend
- **FastAPI** - Modern Python web framework
- **pyttsx3** - Text-to-speech engine
- **SpeechRecognition** - Speech-to-text
- **PyAudio** - Audio I/O
- **Uvicorn** - ASGI server

## 📡 API Endpoints

### Base URL: `http://localhost:8000`

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Health check |
| `/command` | POST | Process text command |
| `/speak` | POST | Speak given text |
| `/listen` | POST | Listen and return transcription |
| `/voice-command` | POST | Complete voice interaction |
| `/health` | GET | Server health status |

## 🎨 Features Showcase

### Voice Interaction
- Natural language speech recognition
- Context-aware responses
- JARVIS-like voice synthesis
- Real-time audio processing

### UI/UX
- Holographic animated rings
- Smooth typing animations
- Real-time clock display
- Responsive command input
- Message history

## 🔧 Configuration

### Voice Settings
Edit `backend/utils/tts_engine.py`:
```python
engine.setProperty('rate', 165)    # Speech speed
engine.setProperty('volume', 0.9)  # Volume level
```

### Speech Recognition Settings
Edit `backend/utils/stt_engine.py`:
```python
timeout=5              # Max wait time
phrase_time_limit=10   # Max phrase duration
```

## 🐛 Troubleshooting

### Backend won't start (Port in use)
```bash
# Kill Python processes
Get-Process python | Stop-Process -Force
```

### PyAudio installation fails
```bash
# On Windows, install pipwin first
pip install pipwin
pipwin install pyaudio
```

### Microphone not detected
- Check Windows microphone permissions
- Ensure default microphone is selected in Sound settings

## 📝 Future Enhancements

- [ ] AI Integration (OpenAI/Gemini)
- [ ] Real weather API
- [ ] Calendar & reminders
- [ ] Email integration
- [ ] System control (open apps, volume)
- [ ] Task management
- [ ] News & information retrieval
- [ ] Smart home integration
- [ ] Multi-user support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Kaviyarasu**
- GitHub: [@Kaviyarasu24](https://github.com/Kaviyarasu24)

## 🙏 Acknowledgments

- Inspired by Iron Man's EDITH AI system
- Built with modern web technologies
- Community-driven development

---

⭐ Star this repository if you find it helpful!
- **State Management**: TanStack Query
- **Routing**: React Router
- **Forms**: React Hook Form with Zod validation

### Backend
- **Language**: Python
- **Framework**: (Add your framework - Flask/FastAPI/etc)

## Features

- Standalone application mode (opens as app window)
- Full screen support
- Modern, responsive UI
- Component-based architecture
- Type-safe development with TypeScript
- Python backend for AI processing

## License

MIT

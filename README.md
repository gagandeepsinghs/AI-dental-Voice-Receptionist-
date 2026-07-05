# Smile Dental — AI Receptionist Dashboard

A fully functional, enterprise-grade AI Receptionist dashboard for a dental clinic. It features a modern 3-column UI, a real-time chat interface connected to an advanced Large Language Model (LLM), and an integrated Voice TTS (Text-to-Speech) agent.

---

## ⚡ Quick Start Commands (TL;DR)

If you just want to get the project running immediately, open your terminal in the project folder and run these two commands:

```bash
# 1. Install all required dependencies
pip install fastapi uvicorn openai python-dotenv pydantic sqlalchemy

# 2. Start the FastAPI server
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
*Then open your browser to [http://127.0.0.1:8000](http://127.0.0.1:8000)*

---

## 🚀 Detailed Setup Guide

Follow these step-by-step instructions to set up and run the application on your local machine.

### 1. Prerequisites
- **Python 3.9+** installed on your Windows machine.
- A modern web browser (Chrome or Edge recommended for optimal Voice API support).

### 2. Environment Setup
The backend uses environment variables to securely load API keys. 
Create a file named `.env` in the root directory of the project (`e:\Teaching\ai-receptionist\.env`) and add your API key. 

*Note: The project is currently configured to use the incredibly fast **Groq API** with the `llama-3.3-70b-versatile` model.*

Add the following line to your `.env` file:
```env
GROK_API_KEY=gsk_your_groq_api_key_here
```

### 3. Install Required Dependencies
Open your terminal (PowerShell or Command Prompt), navigate to the project folder, and run the following command to install all necessary Python libraries:
```bash
pip install fastapi uvicorn openai python-dotenv pydantic sqlalchemy
```

### 4. Start the Backend Server
Run the following command to start the FastAPI server. The `--reload` flag ensures the server automatically updates if you make changes to the Python code.
```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
You should see terminal output indicating that the server has started successfully on `http://127.0.0.1:8000`.

### 5. Open the Dashboard
Open your web browser and navigate to:
**http://127.0.0.1:8000**

The dashboard will load, and you can immediately begin interacting with the AI Receptionist!

---

## 🛠️ Technology Stack
- **Backend**: FastAPI, Uvicorn, Python
- **AI Integration**: OpenAI SDK (configured for Groq API)
- **Frontend**: Vanilla HTML5, CSS3, JavaScript (No heavy frameworks)
- **Voice**: Native Browser Web Speech API (TTS)

*For more detailed architectural documentation and instructions on how to customize the UI colors and text, please refer to the `project.md` file.*

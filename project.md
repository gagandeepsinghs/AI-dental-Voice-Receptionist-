# Smile Dental — AI Receptionist Dashboard

## 📌 Project Overview
This project is a fully functional, enterprise-grade AI Receptionist dashboard for a dental clinic. It features a modern 3-column UI, a real-time chat interface connected to an advanced Large Language Model (LLM), and an integrated Voice TTS (Text-to-Speech) agent that speaks the AI's responses automatically.

---

## 🛠️ Technology Stack & Libraries Used

### Backend (Python)
- **[FastAPI](https://fastapi.tiangolo.com/):** The core web framework. Used because it is incredibly fast, modern, and perfectly suited for building APIs and serving web applications.
- **[Uvicorn](https://www.uvicorn.org/):** An ASGI web server implementation for Python. Used to actually run the FastAPI application on a local port.
- **[OpenAI SDK (Python)](https://github.com/openai/openai-python):** Used as the universal client to communicate with the LLM. *Note: We configured this client to talk to the **Groq API** (using `llama-3.3-70b-versatile`) instead of OpenAI directly, because Groq provides lightning-fast inference.*
- **[python-dotenv](https://pypi.org/project/python-dotenv/):** Used to securely load API keys and secrets from a local `.env` file so they aren't hardcoded in the script.

### Frontend (Browser)
- **Vanilla HTML5, CSS3, JavaScript:** No heavy frontend frameworks (like React or Vue) were used. This keeps the project lightweight, extremely fast, and very easy to edit for beginners.
- **Web Speech API:** A native browser API used in `app.js` to generate the female receptionist's voice without needing external audio libraries or paid TTS services.

---

## 🚀 How to Run the Project Locally

### 1. Prerequisites
Ensure you have Python installed on your Windows machine.

### 2. Environment Setup
You must have a `.env` file in the root directory (`e:\Teaching\ai-receptionist\.env`).
Inside this file, you must include your Groq API key (currently mapped to the variable name `GROK_API_KEY` in the codebase):
```env
GROK_API_KEY=gsk_your_groq_api_key_here
```

### 3. Install Required Libraries
Open your terminal (PowerShell or Command Prompt), ensure you are in the project folder, and run:
```bash
pip install fastapi uvicorn openai python-dotenv pydantic sqlalchemy
```

### 4. Start the Server
Run the following command to start the FastAPI server with live-reloading enabled:
```bash
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### 5. Open the Application
Open your web browser (Chrome or Edge recommended for best Voice support) and navigate to:
**http://127.0.0.1:8000**

---

## ✏️ How to Edit and Customize the Project

The code has been carefully organized and commented so you can easily modify it.

### Changing the Colors & Theme
Open `frontend/style.css`. At the very top of the file, you will see a `:root` block. Change any of the HEX color codes here, and the entire dashboard will update instantly.
```css
:root {
    --primary: #2563eb;       /* Main blue color for buttons */
    --sidebar-bg: #1e3a8a;    /* Deep blue sidebar background */
    /* ... edit these to rebrand the clinic! */
}
```

### Changing the Clinic Name, Logo, or Text
Open `frontend/index.html`. 
- **Clinic Name:** Look for `<span class="logo-text">Smile Dental</span>` (around line 20).
- **Welcome Text:** Look for `<h2 class="welcome-heading">` in the "Left Column" section.
- **Right Panel Info:** Scroll down to the "Right Column" section to change the phone number, email, and business hours.

### Modifying the Voice Agent
Open `frontend/app.js`.
- **Turn default voice OFF/ON:** Change `let voiceEnabled = true;` at line 2 to `false`.
- **Change the Voice:** Scroll to the very bottom to the `speakText()` function. You can change the preferred voice name (currently looking for "Female", "Zira", or "Samantha") or adjust the `utterance.pitch = 1.1;` to make it sound deeper or higher.

### Modifying the AI's Brain/Instructions
Open `app/services/ai_service.py`. 
Look for the `system_prompt` variable. You can rewrite this prompt to give the AI specific instructions, change its personality, or feed it real data about your clinic (like exact pricing or real doctors' names) so it answers user questions accurately.

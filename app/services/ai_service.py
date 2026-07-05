import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

# Validate key early so the error is clear at startup
api_key = os.getenv("GROK_API_KEY")
if not api_key:
    raise ValueError("GROK_API_KEY is not set. Check your .env file.")

# Groq is OpenAI-compatible — point to Groq's API endpoint
# Note: keys starting with 'gsk_' are Groq keys (groq.com), not xAI keys
client = OpenAI(
    api_key=api_key,
    base_url="https://api.groq.com/openai/v1",
)

SYSTEM_PROMPT = """You are an AI Receptionist for Smile Dental Clinic.

Business Hours: 9 AM to 6 PM

Services:
- Cleaning
- Whitening
- Implants

Always answer politely and concisely."""


def ask_ai(message: str) -> str:
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": message},
            ],
        )
        return response.choices[0].message.content
    except Exception as e:
        print(f"[AI Service Error] {e}")
        return "Sorry, I'm currently unavailable. Please try again later."
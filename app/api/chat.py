from fastapi import APIRouter
from pydantic import BaseModel
import asyncio

from app.services.ai_service import ask_ai

router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)


class ChatRequest(BaseModel):
    message: str


@router.post("/")
async def chat(data: ChatRequest):
    # Run the blocking Grok API call in a thread pool so the event loop is not blocked
    reply = await asyncio.to_thread(ask_ai, data.message)
    return {"reply": reply}
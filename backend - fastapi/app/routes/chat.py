from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Dict
from app.services.gemini_service import gemini_service

router = APIRouter(prefix="/api/chat", tags=["AI Chat"])


class ChatMessage(BaseModel):
    message: str
    air_quality_data: Optional[Dict] = None
    chat_history: Optional[List[Dict]] = None


class HealthAdviceRequest(BaseModel):
    aqi: int
    user_conditions: Optional[List[str]] = None


class ActivityRequest(BaseModel):
    aqi: int
    activity: str
    time_of_day: Optional[str] = None


class ChatResponse(BaseModel):
    response: str
    status: str = "success"


@router.post("/message", response_model=ChatResponse)
async def send_message(chat_message: ChatMessage):
    """
    Send a message to the AI Health Advisor
    """
    try:
        response = await gemini_service.chat(
            message=chat_message.message,
            air_quality_data=chat_message.air_quality_data,
            chat_history=chat_message.chat_history
        )
        return ChatResponse(response=response)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/health-advice", response_model=ChatResponse)
async def get_health_advice(request: HealthAdviceRequest):
    """
    Get health advice based on current AQI and user conditions
    """
    try:
        response = await gemini_service.get_health_advice(
            aqi=request.aqi,
            user_conditions=request.user_conditions
        )
        return ChatResponse(response=response)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/activity-recommendation", response_model=ChatResponse)
async def get_activity_recommendation(request: ActivityRequest):
    """
    Get recommendation for outdoor activities
    """
    try:
        response = await gemini_service.get_activity_recommendation(
            aqi=request.aqi,
            activity=request.activity,
            time_of_day=request.time_of_day
        )
        return ChatResponse(response=response)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/explain/{pollutant}", response_model=ChatResponse)
async def explain_pollutant(pollutant: str):
    """
    Get explanation about a specific pollutant
    """
    try:
        response = await gemini_service.explain_pollutant(pollutant)
        return ChatResponse(response=response)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

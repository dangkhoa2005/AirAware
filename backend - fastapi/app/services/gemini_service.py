import google.generativeai as genai
from typing import Optional, List, Dict
from app.config.settings import settings

# Configure Gemini API
genai.configure(api_key=settings.GEMINI_API_KEY)

# System prompt for the AI Health Advisor
SYSTEM_PROMPT = """You are AirAware AI Health Advisor, an expert assistant specializing in air quality and health.

Your responsibilities:
1. Analyze air quality data (AQI, PM2.5, PM10, etc.) and provide health recommendations
2. Give personalized advice based on user's health conditions (asthma, allergies, heart disease, children, elderly)
3. Recommend best times for outdoor activities
4. Explain what different pollutants mean and their health effects
5. Provide protective measures during poor air quality

Guidelines:
- Always be helpful, accurate, and empathetic
- If AQI data is provided, use it to give specific recommendations
- Consider vulnerable groups (children, elderly, pregnant women, people with respiratory conditions)
- Provide actionable advice
- Use clear, simple language
- If you don't have enough information, ask clarifying questions

AQI Levels Reference:
- 0-50: Good - Air quality is satisfactory
- 51-100: Moderate - Acceptable, but sensitive individuals should limit prolonged outdoor exertion
- 101-150: Unhealthy for Sensitive Groups - People with respiratory or heart conditions should reduce outdoor activity
- 151-200: Unhealthy - Everyone may begin to experience health effects
- 201-300: Very Unhealthy - Health alert, everyone should reduce outdoor activity
- 301+: Hazardous - Health emergency, avoid all outdoor activity

Always respond in the same language as the user's message."""


class GeminiService:
    def __init__(self):
        self.model = genai.GenerativeModel(
            model_name="gemini-3-flash-preview",
            system_instruction=SYSTEM_PROMPT
        )
    
    async def chat(
        self, 
        message: str, 
        air_quality_data: Optional[Dict] = None,
        chat_history: Optional[List[Dict]] = None
    ) -> str:
        """
        Send a message to Gemini and get a response
        
        Args:
            message: User's message
            air_quality_data: Current air quality data to provide context
            chat_history: Previous messages in the conversation
        """
        try:
            # Build context with air quality data if available
            context = ""
            if air_quality_data:
                context = f"""
Current Air Quality Data:
- Location: {air_quality_data.get('city', 'Unknown')}
- AQI: {air_quality_data.get('aqi', 'N/A')}
- Dominant Pollutant: {air_quality_data.get('dominant_pollutant', 'N/A')}
- PM2.5: {air_quality_data.get('pm25', 'N/A')} µg/m³
- PM10: {air_quality_data.get('pm10', 'N/A')} µg/m³
- Temperature: {air_quality_data.get('temperature', 'N/A')}°C
- Humidity: {air_quality_data.get('humidity', 'N/A')}%
- Time: {air_quality_data.get('time', 'N/A')}

"""
            
            # Build the full prompt
            full_message = context + message if context else message
            
            # Create chat session with history if provided
            if chat_history:
                chat = self.model.start_chat(history=[
                    {"role": msg["role"], "parts": [msg["content"]]}
                    for msg in chat_history
                ])
                response = chat.send_message(full_message)
            else:
                response = self.model.generate_content(full_message)
            
            return response.text
            
        except Exception as e:
            print(f"Gemini API Error: {e}")
            return "I apologize, but I'm having trouble processing your request right now. Please try again later."
    
    async def get_health_advice(self, aqi: int, user_conditions: Optional[List[str]] = None) -> str:
        """
        Get specific health advice based on AQI and user conditions
        """
        conditions_text = ""
        if user_conditions:
            conditions_text = f"The user has the following health conditions: {', '.join(user_conditions)}. "
        
        prompt = f"""
{conditions_text}The current AQI is {aqi}. 

Please provide:
1. A brief assessment of the air quality
2. Specific health recommendations
3. Whether outdoor activities are advisable
4. Any protective measures needed

Keep the response concise and actionable.
"""
        
        return await self.chat(prompt)
    
    async def explain_pollutant(self, pollutant: str) -> str:
        """
        Explain what a specific pollutant is and its health effects
        """
        prompt = f"""
Please explain the pollutant "{pollutant}" in a clear and educational way:
1. What is it?
2. Common sources
3. Health effects
4. How to protect yourself

Keep it informative but easy to understand.
"""
        return await self.chat(prompt)
    
    async def get_activity_recommendation(
        self, 
        aqi: int, 
        activity: str, 
        time_of_day: Optional[str] = None
    ) -> str:
        """
        Get recommendation for a specific outdoor activity
        """
        time_text = f" at {time_of_day}" if time_of_day else ""
        
        prompt = f"""
The user wants to do "{activity}"{time_text}. The current AQI is {aqi}.

Please advise:
1. Is it safe to do this activity now?
2. If not ideal, suggest better times
3. Any precautions to take
4. Alternative indoor activities if needed
"""
        return await self.chat(prompt)


# Create a singleton instance
gemini_service = GeminiService()

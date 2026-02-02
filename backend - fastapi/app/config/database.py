from motor.motor_asyncio import AsyncIOMotorClient
from app.config.settings import settings

client = AsyncIOMotorClient(settings.MONGO_URL)

db = client[settings.PROJECT_NAME]
air_quality_collection = db["air_quality"]


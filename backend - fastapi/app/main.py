from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services.waqi_service import WAQIService
from app.routes.city_air_quality import router as city_air_quality_router
from app.routes.users import router as users_router
from app.routes.chat import router as chat_router

app = FastAPI(
    title="AirAware API",
    description="API for Air Quality Monitoring, User Management, and AI Health Advisor",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def homepage():
    return {"message": "Welcome to AirAware - Air Quality Monitoring API"}

@app.get("/get-city-air-quality/geo")
def get_geo(lat: float, lon: float):
    return WAQIService.get_by_geo(lat, lon)

# Include routers
app.include_router(city_air_quality_router)
app.include_router(users_router)
app.include_router(chat_router)




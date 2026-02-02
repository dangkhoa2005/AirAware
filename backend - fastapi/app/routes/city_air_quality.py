from fastapi import APIRouter, HTTPException,Query
from app.services.waqi_service import WAQIService
from app.schemas.waqi_schemas import WAQIResponse

router = APIRouter(prefix="/get-city-air-quality", tags=["Air Quality"])

@router.get("/geo", response_model=WAQIResponse)
def get_air_quality_by_geo(
    lat: float = Query(..., ge=-90, le=90),
    lon: float = Query(..., ge=-180, le=180),
):
    try:
        return WAQIService.get_by_geo(lat, lon)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.get("/{city}", response_model=WAQIResponse)
def get_air_quality(city: str):
    try:
        return WAQIService.get_city_air_quality(city)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


from pydantic import BaseModel, Field
from datetime import datetime, timezone
from typing import Optional

class AirQualityRecord(BaseModel):
    """
    Schema for storing air quality data in database
    Designed according to user requirements:
    - timestamp
    - station_id
    - lat
    - lon
    - aqi
    - pm25
    - pm10
    - temperature
    - humidity
    - wind
    - pressure
    - dominant_pollutant
    """
    id: Optional[str] = Field(None, alias='_id')
    
    # Time information
    timestamp: datetime
    
    # Station/Location information
    station_id: int  # idx from WAQI API
    station_name: str
    lat: float
    lon: float
    
    # Air Quality Index
    aqi: int
    
    # Pollutants
    pm25: Optional[float] = None
    pm10: Optional[float] = None
    
    # Weather conditions
    temperature: Optional[float] = None  # t from iaqi
    humidity: Optional[float] = None     # h from iaqi
    wind: Optional[float] = None         # w from iaqi
    pressure: Optional[float] = None     # p from iaqi
    
    # Dominant pollutant
    dominant_pollutant: Optional[str] = None
    
    # Metadata
    timezone: str
    source: str = "WAQI"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Config:
        populate_by_name = True
        json_encoders = {datetime: lambda v: v.isoformat()}


class AirQualityCreate(BaseModel):
    """Schema for creating new air quality record from API data"""
    station_id: int
    station_name: str
    lat: float
    lon: float
    aqi: int
    pm25: Optional[float] = None
    pm10: Optional[float] = None
    temperature: Optional[float] = None
    humidity: Optional[float] = None
    wind: Optional[float] = None
    pressure: Optional[float] = None
    dominant_pollutant: Optional[str] = None
    timestamp: datetime
    timezone: str


class AirQualitySummary(BaseModel):
    """Summary response for air quality"""
    station_name: str
    lat: float
    lon: float
    aqi: int
    pm25: Optional[float] = None
    pm10: Optional[float] = None
    dominant_pollutant: Optional[str] = None
    aqi_level: str
    timestamp: datetime

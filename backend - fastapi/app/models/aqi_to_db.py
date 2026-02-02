from pydantic import BaseModel, Field
from datetime import datetime, timezone
from typing import Optional

class AirQualityDocument(BaseModel):
    id: Optional[str] = Field(None, alias='_id')

    location_name: str
    latitude: float
    longitude: float

    aqi: int
    pm25: Optional[float] = None

    dominant_pollutant: Optional[str] 
    observed_at: datetime
    time_zone: str

    source: str
    created_at: datetime = Field(default_factory=datetime.now(timezone.utc))
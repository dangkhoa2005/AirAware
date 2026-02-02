from pydantic import BaseModel
from typing import List, Optional


class Attribution(BaseModel):
    url: str
    name: str
    logo: Optional[str] = None

class City(BaseModel):
    geo: List[float]
    name: str
    url: str
    location: Optional[str] = None


class IAQIValue(BaseModel):
    v: float


class IAQI(BaseModel):
    dew: Optional[IAQIValue] = None
    h: Optional[IAQIValue] = None
    no2: Optional[IAQIValue] = None
    o3: Optional[IAQIValue] = None
    p: Optional[IAQIValue] = None
    pm10: Optional[IAQIValue] = None
    pm25: Optional[IAQIValue] = None
    t: Optional[IAQIValue] = None
    w: Optional[IAQIValue] = None
    wg: Optional[IAQIValue] = None


class Time(BaseModel):
    s: str
    tz: str
    v: int
    iso: str


class ForecastItem(BaseModel):
    avg: int
    day: str
    min: int
    max: int


class DailyForecast(BaseModel):
    o3: Optional[List[ForecastItem]] = None
    pm10: Optional[List[ForecastItem]] = None
    pm25: Optional[List[ForecastItem]] = None
    uvi: Optional[List[ForecastItem]] = None


class Forecast(BaseModel):
    daily: DailyForecast


class WAQIData(BaseModel):
    aqi: int
    idx: int
    attributions: List[Attribution]
    city: City
    dominentpol: Optional[str]
    iaqi: IAQI
    time: Time
    forecast: Optional[Forecast] = None


class WAQIResponse(BaseModel):
    status: str
    data: WAQIData

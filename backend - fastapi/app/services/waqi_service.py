import requests
from app.schemas.waqi_schemas import WAQIResponse
from app.config.settings import settings
from fastapi import HTTPException


class WAQIService:
    BASE_URL = settings.WAQI_BASE_URL 

    #Get by city name
    @staticmethod
    def get_city_air_quality(city: str) -> WAQIResponse:
        url = f"{WAQIService.BASE_URL}/feed/{city}/"
        params = {"token": settings.WAQI_API_TOKEN}

        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()

        json_data = response.json()

        if json_data.get("status") != "ok":
            raise ValueError("WAQI API returned non-ok status")

        return WAQIResponse.model_validate(json_data)

    #Get by location of user
    @staticmethod
    def get_by_geo(lat: float, lon: float) -> WAQIResponse:
        lat = round(lat, 6)
        lon = round(lon, 6)

        url = f"{settings.WAQI_BASE_URL}/feed/geo:{lat};{lon}/?token={settings.WAQI_API_TOKEN}"
        print("WAQI URL:", url)
        response = requests.get(url, timeout=10)
        response.raise_for_status()

        data = response.json()
        if data.get("status") != "ok":
            status_code = data.get("status_code")
            if status_code == 404:
                raise ValueError(f"No station found near {lat}, {lon}")

        return WAQIResponse.model_validate(data)

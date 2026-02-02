from datetime import datetime, timezone
from typing import Optional, List
from app.config.database import db
from app.models.air_quality import AirQualityCreate, AirQualityRecord

# Get air quality collection
air_quality_collection = db["air_quality_records"]


class AirQualityDBService:
    @staticmethod
    def get_aqi_level(aqi: int) -> str:
        """Get AQI level description"""
        if aqi <= 50:
            return "Good"
        elif aqi <= 100:
            return "Moderate"
        elif aqi <= 150:
            return "Unhealthy for Sensitive Groups"
        elif aqi <= 200:
            return "Unhealthy"
        elif aqi <= 300:
            return "Very Unhealthy"
        else:
            return "Hazardous"

    @staticmethod
    async def save_air_quality(data: AirQualityCreate) -> str:
        """Save air quality record to database"""
        record = {
            "timestamp": data.timestamp,
            "station_id": data.station_id,
            "station_name": data.station_name,
            "lat": data.lat,
            "lon": data.lon,
            "aqi": data.aqi,
            "pm25": data.pm25,
            "pm10": data.pm10,
            "temperature": data.temperature,
            "humidity": data.humidity,
            "wind": data.wind,
            "pressure": data.pressure,
            "dominant_pollutant": data.dominant_pollutant,
            "timezone": data.timezone,
            "source": "WAQI",
            "created_at": datetime.now(timezone.utc)
        }
        
        result = await air_quality_collection.insert_one(record)
        return str(result.inserted_id)

    @staticmethod
    async def save_from_waqi_response(waqi_data: dict) -> str:
        """Save air quality record from WAQI API response"""
        data = waqi_data.get("data", {})
        city = data.get("city", {})
        iaqi = data.get("iaqi", {})
        time_data = data.get("time", {})
        
        # Extract coordinates
        geo = city.get("geo", [0, 0])
        lat = geo[0] if len(geo) > 0 else 0
        lon = geo[1] if len(geo) > 1 else 0
        
        # Parse timestamp
        timestamp = datetime.fromisoformat(time_data.get("iso", datetime.now(timezone.utc).isoformat()))
        
        record = {
            "timestamp": timestamp,
            "station_id": data.get("idx", 0),
            "station_name": city.get("name", "Unknown"),
            "lat": lat,
            "lon": lon,
            "aqi": data.get("aqi", 0),
            "pm25": iaqi.get("pm25", {}).get("v"),
            "pm10": iaqi.get("pm10", {}).get("v"),
            "temperature": iaqi.get("t", {}).get("v"),
            "humidity": iaqi.get("h", {}).get("v"),
            "wind": iaqi.get("w", {}).get("v"),
            "pressure": iaqi.get("p", {}).get("v"),
            "dominant_pollutant": data.get("dominentpol"),
            "timezone": time_data.get("tz", "UTC"),
            "source": "WAQI",
            "created_at": datetime.now(timezone.utc)
        }
        
        result = await air_quality_collection.insert_one(record)
        return str(result.inserted_id)

    @staticmethod
    async def get_records_by_station(station_id: int, limit: int = 100) -> List[dict]:
        """Get air quality records by station ID"""
        cursor = air_quality_collection.find(
            {"station_id": station_id}
        ).sort("timestamp", -1).limit(limit)
        
        records = await cursor.to_list(length=limit)
        return records

    @staticmethod
    async def get_records_by_location(lat: float, lon: float, radius_km: float = 10, limit: int = 100) -> List[dict]:
        """Get air quality records near a location"""
        # Simple distance calculation (not using geospatial index for simplicity)
        # For production, consider using MongoDB geospatial queries
        cursor = air_quality_collection.find({
            "lat": {"$gte": lat - 0.1, "$lte": lat + 0.1},
            "lon": {"$gte": lon - 0.1, "$lte": lon + 0.1}
        }).sort("timestamp", -1).limit(limit)
        
        records = await cursor.to_list(length=limit)
        return records

    @staticmethod
    async def get_latest_by_station(station_id: int) -> Optional[dict]:
        """Get latest air quality record for a station"""
        record = await air_quality_collection.find_one(
            {"station_id": station_id},
            sort=[("timestamp", -1)]
        )
        return record

    @staticmethod
    async def get_statistics(station_id: int, start_date: datetime, end_date: datetime) -> dict:
        """Get statistics for a station within date range"""
        pipeline = [
            {
                "$match": {
                    "station_id": station_id,
                    "timestamp": {"$gte": start_date, "$lte": end_date}
                }
            },
            {
                "$group": {
                    "_id": None,
                    "avg_aqi": {"$avg": "$aqi"},
                    "max_aqi": {"$max": "$aqi"},
                    "min_aqi": {"$min": "$aqi"},
                    "avg_pm25": {"$avg": "$pm25"},
                    "avg_pm10": {"$avg": "$pm10"},
                    "count": {"$sum": 1}
                }
            }
        ]
        
        cursor = air_quality_collection.aggregate(pipeline)
        results = await cursor.to_list(length=1)
        
        if results:
            return results[0]
        return {"avg_aqi": 0, "max_aqi": 0, "min_aqi": 0, "count": 0}

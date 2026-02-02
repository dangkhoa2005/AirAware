from datetime import datetime, timezone
from typing import Optional
import bcrypt
from app.config.database import db
from app.models.user import UserCreate

# Get users collection
users_collection = db["users"]


class UserService:
    @staticmethod
    def hash_password(password: str) -> str:
        """Hash a password using bcrypt"""
        salt = bcrypt.gensalt()
        return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')

    @staticmethod
    def verify_password(plain_password: str, hashed_password: str) -> bool:
        """Verify a password against a hash"""
        return bcrypt.checkpw(
            plain_password.encode('utf-8'),
            hashed_password.encode('utf-8')
        )

    @staticmethod
    async def get_user_by_email(email: str) -> Optional[dict]:
        """Get user by email"""
        user = await users_collection.find_one({"email": email.lower()})
        return user

    @staticmethod
    async def create_user(user_data: UserCreate) -> dict:
        """Create a new user"""
        # Check if email already exists
        existing_user = await UserService.get_user_by_email(user_data.email)
        if existing_user:
            raise ValueError("Email đã được sử dụng")

        # Hash password
        hashed_password = UserService.hash_password(user_data.password)

        # Create user document
        user_doc = {
            "email": user_data.email.lower(),
            "hashed_password": hashed_password,
            "full_name": user_data.full_name,
            "phone": user_data.phone,
            "city": user_data.city,
            "is_active": True,
            "is_verified": False,
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc)
        }

        # Insert into database
        result = await users_collection.insert_one(user_doc)
        
        # Return user response
        return {
            "id": str(result.inserted_id),
            "email": user_doc["email"],
            "full_name": user_doc["full_name"],
            "phone": user_doc["phone"],
            "city": user_doc["city"],
            "is_active": user_doc["is_active"],
            "created_at": user_doc["created_at"]
        }

    @staticmethod
    async def authenticate_user(email: str, password: str) -> Optional[dict]:
        """Authenticate user with email and password"""
        user = await UserService.get_user_by_email(email)
        
        if not user:
            return None
        
        if not UserService.verify_password(password, user["hashed_password"]):
            return None
        
        if not user.get("is_active", True):
            return None
        
        return user

    @staticmethod
    async def update_user(email: str, update_data: dict) -> Optional[dict]:
        """Update user data"""
        update_data["updated_at"] = datetime.now(timezone.utc)
        
        result = await users_collection.find_one_and_update(
            {"email": email.lower()},
            {"$set": update_data},
            return_document=True
        )
        
        return result

    @staticmethod
    async def delete_user(email: str) -> bool:
        """Delete user (soft delete - set is_active to False)"""
        result = await users_collection.update_one(
            {"email": email.lower()},
            {"$set": {"is_active": False, "updated_at": datetime.now(timezone.utc)}}
        )
        return result.modified_count > 0

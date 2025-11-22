from fastapi import APIRouter, HTTPException, status, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.user import UserCreate, UserLogin, UserResponse, UserUpdate
from utils.auth import verify_password, get_password_hash, create_access_token
from utils.dependencies import get_current_user
from utils.helpers import serialize_doc
from bson import ObjectId
from datetime import datetime
import os

router = APIRouter(prefix="/auth", tags=["Authentication"])

# Get DB connection
from motor.motor_asyncio import AsyncIOMotorClient
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'incort_ro')]

@router.post("/register", response_model=dict)
async def register(user_data: UserCreate):
    """Register a new user."""
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create user
    user_dict = user_data.dict()
    user_dict["password"] = get_password_hash(user_data.password)
    user_dict["role"] = "user"
    user_dict["addresses"] = []
    user_dict["createdAt"] = datetime.utcnow()
    user_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.users.insert_one(user_dict)
    user_id = str(result.inserted_id)
    
    # Create JWT token
    access_token = create_access_token(data={"sub": user_id})
    
    # Get user data without password
    user = await db.users.find_one({"_id": ObjectId(user_id)})
    user_response = serialize_doc(user)
    del user_response["password"]
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_response
    }

@router.post("/login", response_model=dict)
async def login(credentials: UserLogin):
    """Login user and return JWT token."""
    # Find user
    user = await db.users.find_one({"email": credentials.email})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    # Verify password
    if not verify_password(credentials.password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    # Create JWT token
    access_token = create_access_token(data={"sub": str(user["_id"])})
    
    # Serialize user data
    user_response = serialize_doc(user)
    del user_response["password"]
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_response
    }

@router.get("/me", response_model=dict)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    """Get current user information."""
    user_response = serialize_doc(current_user)
    del user_response["password"]
    return user_response

@router.put("/update-profile", response_model=dict)
async def update_profile(user_update: UserUpdate, current_user: dict = Depends(get_current_user)):
    """Update user profile."""
    update_data = {k: v for k, v in user_update.dict().items() if v is not None}
    update_data["updatedAt"] = datetime.utcnow()
    
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$set": update_data}
    )
    
    # Get updated user
    user = await db.users.find_one({"_id": current_user["_id"]})
    user_response = serialize_doc(user)
    del user_response["password"]
    
    return user_response

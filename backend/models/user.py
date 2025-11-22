from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from models.common import PyObjectId

class Address(BaseModel):
    type: str  # "billing" or "shipping"
    street: str
    city: str
    county: str
    postalCode: str
    country: str = "Romania"
    isDefault: bool = False

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    firstName: str
    lastName: str
    phone: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserUpdate(BaseModel):
    firstName: Optional[str] = None
    lastName: Optional[str] = None
    phone: Optional[str] = None
    addresses: Optional[List[Address]] = None

class User(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id")
    email: EmailStr
    password: str  # Hashed
    firstName: str
    lastName: str
    phone: Optional[str] = None
    role: str = "user"  # "user" or "admin"
    addresses: List[Address] = []
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class UserResponse(BaseModel):
    id: str
    email: EmailStr
    firstName: str
    lastName: str
    phone: Optional[str] = None
    role: str
    addresses: List[Address] = []
    createdAt: datetime

    class Config:
        populate_by_name = True

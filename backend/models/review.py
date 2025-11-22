from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime
from models.common import PyObjectId

class ReviewCreate(BaseModel):
    productId: str
    rating: int  # 1-5
    comment: str

class ReviewUpdate(BaseModel):
    rating: Optional[int] = None
    comment: Optional[str] = None

class Review(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    productId: str
    userId: str
    userName: str
    rating: int
    comment: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)

class ReviewResponse(BaseModel):
    id: str
    productId: str
    userName: str
    rating: int
    comment: str
    date: str

    model_config = ConfigDict(populate_by_name=True)

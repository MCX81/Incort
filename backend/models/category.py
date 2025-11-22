from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime
from models.common import PyObjectId

class CategoryCreate(BaseModel):
    name: str
    slug: str
    icon: Optional[str] = "Box"

class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    icon: Optional[str] = None

class Category(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    slug: str
    icon: str = "Box"
    productsCount: int = 0
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)

class CategoryResponse(BaseModel):
    id: str
    name: str
    slug: str
    icon: str
    count: int

    model_config = ConfigDict(populate_by_name=True)

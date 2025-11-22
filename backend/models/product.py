from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List, Dict
from datetime import datetime
from models.common import PyObjectId

class ProductCreate(BaseModel):
    name: str
    slug: str
    description: str
    price: float
    oldPrice: Optional[float] = None
    categoryId: str
    category: str
    categorySlug: str
    brand: str
    images: List[str]
    inStock: bool = True
    stockQuantity: int = 0
    features: List[str] = []
    specifications: Dict[str, str] = {}

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    oldPrice: Optional[float] = None
    categoryId: Optional[str] = None
    category: Optional[str] = None
    categorySlug: Optional[str] = None
    brand: Optional[str] = None
    images: Optional[List[str]] = None
    inStock: Optional[bool] = None
    stockQuantity: Optional[int] = None
    features: Optional[List[str]] = None
    specifications: Optional[Dict[str, str]] = None

class Product(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    slug: str
    description: str
    price: float
    oldPrice: Optional[float] = None
    categoryId: str
    category: str
    categorySlug: str
    brand: str
    images: List[str]
    inStock: bool = True
    stockQuantity: int = 0
    rating: float = 0.0
    reviewsCount: int = 0
    features: List[str] = []
    specifications: Dict[str, str] = {}
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)

class ProductResponse(BaseModel):
    id: str
    name: str
    slug: str
    description: str
    price: float
    oldPrice: Optional[float] = None
    category: str
    categorySlug: str
    brand: str
    image: str
    images: List[str]
    inStock: bool
    rating: float
    reviews: int
    features: List[str]
    specifications: Dict[str, str]

    model_config = ConfigDict(populate_by_name=True)

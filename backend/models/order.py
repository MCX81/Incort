from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from models.common import PyObjectId

class OrderItem(BaseModel):
    productId: str
    productName: str
    productImage: str
    quantity: int
    price: float
    subtotal: float

class OrderAddress(BaseModel):
    street: str
    city: str
    county: str
    postalCode: str
    country: str
    firstName: str
    lastName: str
    phone: str

class OrderCreate(BaseModel):
    items: List[OrderItem]
    shippingAddress: OrderAddress
    billingAddress: OrderAddress
    paymentMethod: str = "card"

class Order(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    userId: str
    orderNumber: str
    items: List[OrderItem]
    subtotal: float
    shipping: float
    total: float
    status: str = "pending"  # pending, processing, paid, shipped, delivered, cancelled
    paymentStatus: str = "pending"  # pending, paid, failed
    paymentMethod: str
    paymentId: Optional[str] = None
    shippingAddress: OrderAddress
    billingAddress: OrderAddress
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    updatedAt: datetime = Field(default_factory=datetime.utcnow)

    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)

class OrderResponse(BaseModel):
    id: str
    orderNumber: str
    items: List[OrderItem]
    subtotal: float
    shipping: float
    total: float
    status: str
    paymentStatus: str
    createdAt: datetime

    model_config = ConfigDict(populate_by_name=True)

from pydantic import BaseModel, Field
from typing import Optional, List, Dict
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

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
    id: Optional[PyObjectId] = Field(alias="_id")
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

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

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

    class Config:
        populate_by_name = True

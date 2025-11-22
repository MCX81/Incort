from fastapi import APIRouter, HTTPException, status, Depends
from typing import List
from models.category import CategoryCreate, CategoryUpdate
from utils.dependencies import get_current_admin
from utils.helpers import serialize_doc
from bson import ObjectId
from datetime import datetime
import os

router = APIRouter(prefix="/categories", tags=["Categories"])

# Get DB connection
from motor.motor_asyncio import AsyncIOMotorClient
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'incort_ro')]

@router.get("", response_model=List[dict])
async def get_categories():
    """Get all categories."""
    categories = await db.categories.find().to_list(1000)
    serialized = []
    for cat in categories:
        c = serialize_doc(cat)
        c["count"] = c.get("productsCount", 0)
        serialized.append(c)
    return serialized

@router.get("/{category_id}", response_model=dict)
async def get_category(category_id: str):
    """Get a single category by ID."""
    if not ObjectId.is_valid(category_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid category ID"
        )
    
    category = await db.categories.find_one({"_id": ObjectId(category_id)})
    if not category:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    c = serialize_doc(category)
    c["count"] = c.get("productsCount", 0)
    return c

@router.post("", response_model=dict)
async def create_category(category_data: CategoryCreate, current_user: dict = Depends(get_current_admin)):
    """Create a new category (admin only)."""
    # Check if slug already exists
    existing = await db.categories.find_one({"slug": category_data.slug})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Category with this slug already exists"
        )
    
    category_dict = category_data.dict()
    category_dict["productsCount"] = 0
    category_dict["createdAt"] = datetime.utcnow()
    category_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.categories.insert_one(category_dict)
    category = await db.categories.find_one({"_id": result.inserted_id})
    return serialize_doc(category)

@router.put("/{category_id}", response_model=dict)
async def update_category(category_id: str, category_update: CategoryUpdate, current_user: dict = Depends(get_current_admin)):
    """Update a category (admin only)."""
    if not ObjectId.is_valid(category_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid category ID"
        )
    
    update_data = {k: v for k, v in category_update.dict().items() if v is not None}
    update_data["updatedAt"] = datetime.utcnow()
    
    result = await db.categories.update_one(
        {"_id": ObjectId(category_id)},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    category = await db.categories.find_one({"_id": ObjectId(category_id)})
    return serialize_doc(category)

@router.delete("/{category_id}")
async def delete_category(category_id: str, current_user: dict = Depends(get_current_admin)):
    """Delete a category (admin only)."""
    if not ObjectId.is_valid(category_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid category ID"
        )
    
    # Check if category has products
    products_count = await db.products.count_documents({"categoryId": category_id})
    if products_count > 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot delete category with {products_count} products"
        )
    
    result = await db.categories.delete_one({"_id": ObjectId(category_id)})
    if result.deleted_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found"
        )
    
    return {"message": "Category deleted successfully"}

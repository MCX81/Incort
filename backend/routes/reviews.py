from fastapi import APIRouter, HTTPException, status, Depends
from typing import List
from models.review import ReviewCreate, ReviewUpdate
from utils.dependencies import get_current_user
from utils.helpers import serialize_doc
from bson import ObjectId
from datetime import datetime
import os

router = APIRouter(prefix="/reviews", tags=["Reviews"])

# Get DB connection
from motor.motor_asyncio import AsyncIOMotorClient
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'incort_ro')]

@router.get("/product/{product_id}", response_model=List[dict])
async def get_product_reviews(product_id: str):
    """Get all reviews for a product."""
    reviews = await db.reviews.find({"productId": product_id}).sort("createdAt", -1).to_list(1000)
    serialized = []
    for review in reviews:
        r = serialize_doc(review)
        r["date"] = r["createdAt"].strftime("%Y-%m-%d")
        serialized.append(r)
    return serialized

@router.post("", response_model=dict)
async def create_review(review_data: ReviewCreate, current_user: dict = Depends(get_current_user)):
    """Create a review for a product."""
    # Validate rating
    if review_data.rating < 1 or review_data.rating > 5:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Rating must be between 1 and 5"
        )
    
    # Check if product exists
    product = await db.products.find_one({"_id": ObjectId(review_data.productId)})
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    # Check if user already reviewed this product
    existing = await db.reviews.find_one({
        "productId": review_data.productId,
        "userId": str(current_user["_id"])
    })
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You have already reviewed this product"
        )
    
    # Create review
    review_dict = review_data.dict()
    review_dict["userId"] = str(current_user["_id"])
    review_dict["userName"] = f"{current_user['firstName']} {current_user['lastName']}"
    review_dict["createdAt"] = datetime.utcnow()
    review_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.reviews.insert_one(review_dict)
    
    # Update product rating
    await update_product_rating(review_data.productId)
    
    review = await db.reviews.find_one({"_id": result.inserted_id})
    return serialize_doc(review)

@router.put("/{review_id}", response_model=dict)
async def update_review(review_id: str, review_update: ReviewUpdate, current_user: dict = Depends(get_current_user)):
    """Update own review."""
    if not ObjectId.is_valid(review_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid review ID"
        )
    
    # Check if review exists and belongs to user
    review = await db.reviews.find_one({"_id": ObjectId(review_id)})
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
    
    if review["userId"] != str(current_user["_id"]):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only update your own reviews"
        )
    
    # Update review
    update_data = {k: v for k, v in review_update.dict().items() if v is not None}
    update_data["updatedAt"] = datetime.utcnow()
    
    await db.reviews.update_one(
        {"_id": ObjectId(review_id)},
        {"$set": update_data}
    )
    
    # Update product rating
    await update_product_rating(review["productId"])
    
    updated_review = await db.reviews.find_one({"_id": ObjectId(review_id)})
    return serialize_doc(updated_review)

@router.delete("/{review_id}")
async def delete_review(review_id: str, current_user: dict = Depends(get_current_user)):
    """Delete own review."""
    if not ObjectId.is_valid(review_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid review ID"
        )
    
    # Check if review exists and belongs to user
    review = await db.reviews.find_one({"_id": ObjectId(review_id)})
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
    
    if review["userId"] != str(current_user["_id"]) and current_user.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only delete your own reviews"
        )
    
    product_id = review["productId"]
    
    await db.reviews.delete_one({"_id": ObjectId(review_id)})
    
    # Update product rating
    await update_product_rating(product_id)
    
    return {"message": "Review deleted successfully"}

async def update_product_rating(product_id: str):
    """Recalculate and update product rating."""
    reviews = await db.reviews.find({"productId": product_id}).to_list(1000)
    
    if reviews:
        total_rating = sum(r["rating"] for r in reviews)
        avg_rating = round(total_rating / len(reviews), 1)
        reviews_count = len(reviews)
    else:
        avg_rating = 0.0
        reviews_count = 0
    
    await db.products.update_one(
        {"_id": ObjectId(product_id)},
        {"$set": {"rating": avg_rating, "reviewsCount": reviews_count}}
    )

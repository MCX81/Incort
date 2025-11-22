from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from models.product import ProductCreate, ProductUpdate, Product
from utils.dependencies import get_current_admin, OptionalAuth
from utils.helpers import serialize_doc
from bson import ObjectId
from datetime import datetime
import os

router = APIRouter(prefix="/products", tags=["Products"])

# Get DB connection
from motor.motor_asyncio import AsyncIOMotorClient
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'incort_ro')]

@router.get("", response_model=dict)
async def get_products(
    category: Optional[str] = None,
    brand: Optional[str] = None,
    search: Optional[str] = None,
    minPrice: Optional[float] = None,
    maxPrice: Optional[float] = None,
    inStock: Optional[bool] = None,
    sortBy: Optional[str] = "default",
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100)
):
    """Get all products with filtering and pagination."""
    query = {}
    
    # Build query filters
    if category:
        query["categorySlug"] = category
    
    if brand:
        query["brand"] = brand
    
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}},
            {"brand": {"$regex": search, "$options": "i"}}
        ]
    
    if minPrice is not None or maxPrice is not None:
        query["price"] = {}
        if minPrice is not None:
            query["price"]["$gte"] = minPrice
        if maxPrice is not None:
            query["price"]["$lte"] = maxPrice
    
    if inStock is not None:
        query["inStock"] = inStock
    
    # Sorting
    sort_options = {
        "price-asc": [("price", 1)],
        "price-desc": [("price", -1)],
        "name-asc": [("name", 1)],
        "rating": [("rating", -1)],
        "default": [("createdAt", -1)]
    }
    sort = sort_options.get(sortBy, [("createdAt", -1)])
    
    # Count total
    total = await db.products.count_documents(query)
    
    # Get products
    skip = (page - 1) * limit
    cursor = db.products.find(query).sort(sort).skip(skip).limit(limit)
    products = await cursor.to_list(length=limit)
    
    # Serialize products
    serialized_products = []
    for product in products:
        p = serialize_doc(product)
        p["image"] = p["images"][0] if p["images"] else ""
        p["reviews"] = p.get("reviewsCount", 0)
        serialized_products.append(p)
    
    return {
        "products": serialized_products,
        "total": total,
        "page": page,
        "limit": limit,
        "pages": (total + limit - 1) // limit
    }

@router.get("/slug/{slug}", response_model=dict)
async def get_product_by_slug(slug: str):
    """Get a single product by slug."""
    product = await db.products.find_one({"slug": slug})
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    p = serialize_doc(product)
    p["image"] = p["images"][0] if p["images"] else ""
    p["reviews"] = p.get("reviewsCount", 0)
    return p

@router.get("/{product_id}", response_model=dict)
async def get_product(product_id: str):
    """Get a single product by ID."""
    if not ObjectId.is_valid(product_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid product ID"
        )
    
    product = await db.products.find_one({"_id": ObjectId(product_id)})
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    p = serialize_doc(product)
    p["image"] = p["images"][0] if p["images"] else ""
    p["reviews"] = p.get("reviewsCount", 0)
    return p

@router.post("", response_model=dict)
async def create_product(product_data: ProductCreate, current_user: dict = Depends(get_current_admin)):
    """Create a new product (admin only)."""
    # Check if slug already exists
    existing = await db.products.find_one({"slug": product_data.slug})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Product with this slug already exists"
        )
    
    product_dict = product_data.dict()
    product_dict["rating"] = 0.0
    product_dict["reviewsCount"] = 0
    product_dict["createdAt"] = datetime.utcnow()
    product_dict["updatedAt"] = datetime.utcnow()
    
    result = await db.products.insert_one(product_dict)
    
    # Update category count
    await db.categories.update_one(
        {"_id": ObjectId(product_data.categoryId)},
        {"$inc": {"productsCount": 1}}
    )
    
    product = await db.products.find_one({"_id": result.inserted_id})
    return serialize_doc(product)

@router.put("/{product_id}", response_model=dict)
async def update_product(product_id: str, product_update: ProductUpdate, current_user: dict = Depends(get_current_admin)):
    """Update a product (admin only)."""
    if not ObjectId.is_valid(product_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid product ID"
        )
    
    update_data = {k: v for k, v in product_update.dict().items() if v is not None}
    update_data["updatedAt"] = datetime.utcnow()
    
    result = await db.products.update_one(
        {"_id": ObjectId(product_id)},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    product = await db.products.find_one({"_id": ObjectId(product_id)})
    return serialize_doc(product)

@router.delete("/{product_id}")
async def delete_product(product_id: str, current_user: dict = Depends(get_current_admin)):
    """Delete a product (admin only)."""
    if not ObjectId.is_valid(product_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid product ID"
        )
    
    product = await db.products.find_one({"_id": ObjectId(product_id)})
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    await db.products.delete_one({"_id": ObjectId(product_id)})
    
    # Update category count
    await db.categories.update_one(
        {"_id": ObjectId(product["categoryId"])},
        {"$inc": {"productsCount": -1}}
    )
    
    return {"message": "Product deleted successfully"}

@router.post("/bulk-import", response_model=dict)
async def bulk_import_products(products: List[ProductCreate], current_user: dict = Depends(get_current_admin)):
    """Bulk import products (admin only)."""
    imported_count = 0
    errors = []
    
    for product_data in products:
        try:
            # Check if slug exists
            existing = await db.products.find_one({"slug": product_data.slug})
            if existing:
                errors.append(f"Product with slug '{product_data.slug}' already exists")
                continue
            
            product_dict = product_data.dict()
            product_dict["rating"] = 0.0
            product_dict["reviewsCount"] = 0
            product_dict["createdAt"] = datetime.utcnow()
            product_dict["updatedAt"] = datetime.utcnow()
            
            await db.products.insert_one(product_dict)
            imported_count += 1
            
            # Update category count
            await db.categories.update_one(
                {"_id": ObjectId(product_data.categoryId)},
                {"$inc": {"productsCount": 1}}
            )
        except Exception as e:
            errors.append(f"Error importing product '{product_data.name}': {str(e)}")
    
    return {
        "imported": imported_count,
        "total": len(products),
        "errors": errors
    }

# backend/routers/products.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from bson import ObjectId
from database import Database
from typing import Optional

router = APIRouter(prefix="/products", tags=["products"])

class ProductCreate(BaseModel):
    name: str
    price: float
    category: str
    image: str = "https://via.placeholder.com/300x250/D4A017/FFFFFF?text=Product"

@router.get("/")
def get_products(category: Optional[str] = None):
    db = Database.get_db()
    products = db.products
    
    query = {} if not category else {"category": category}
    all_products = list(products.find(query))
    
    result = []
    for p in all_products:
        product = p.copy()
        product["id"] = str(product.pop("_id"))
        result.append(product)
    
    print(f"📦 Products: {len(result)} for category: {category}")
    return result

@router.post("/")
def create_product(product: ProductCreate):
    db = Database.get_db()
    products = db.products
    
    result = products.insert_one(product.dict())
    new_product = product.dict()
    new_product["id"] = str(result.inserted_id)
    
    print(f"➕ Created: {product.name}")
    return new_product

@router.delete("/{product_id}")
def delete_product(product_id: str):
    db = Database.get_db()
    products = db.products
    
    result = products.delete_one({"_id": ObjectId(product_id)})
    if result.deleted_count == 0:
        raise HTTPException(404, "Product not found")
    
    print(f"🗑️ Deleted: {product_id}")
    return {"message": "Deleted"}

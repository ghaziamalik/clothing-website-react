from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from bson import ObjectId
from database import Database
from typing import List

router = APIRouter(prefix="/cart", tags=["cart"])

class CartItem(BaseModel):
    product_id: str
    quantity: int = 1

class CartCreate(BaseModel):
    user_id: str
    items: List[CartItem]

@router.get("/{user_id}")
def get_cart(user_id: str):
    db = Database.get_db()
    
    # Get cart
    cart = db.carts.find_one({"user_id": user_id})
    if not cart or not cart.get("items"):
        return {"items": [], "total": 0, "user_id": user_id}
    
    
    products = list(db.products.find({}, {"_id": 1, "name": 1, "price": 1, "image": 1, "category": 1}))
    product_map = {str(p["_id"]): p for p in products}
    
    items = []
    total = 0
    
    for item in cart["items"]:
        product = product_map.get(item["product_id"])
        if product:
            items.append({
                "product_id": item["product_id"],
                "quantity": item["quantity"],
                "product": {
                    "id": str(product["_id"]),
                    "name": product["name"],
                    "price": float(product["price"]),
                    "image": product.get("image", "")
                }
            })
            total += float(product["price"]) * item["quantity"]
        else:
            items.append({
                "product_id": item["product_id"],
                "quantity": item["quantity"],
                "product": {"id": item["product_id"], "name": "Product Unavailable", "price": 0}
            })
    
    return {"items": items, "total": total, "user_id": user_id}

@router.post("/")
def add_to_cart(cart_data: CartCreate):
    db = Database.get_db()
    db.carts.update_one(
        {"user_id": cart_data.user_id},
        {"$push": {"items": {"$each": [{"product_id": i.product_id, "quantity": i.quantity} for i in cart_data.items]}}}
    , upsert=True)
    return {"message": "✅ Added to cart"}

@router.delete("/{user_id}")
def clear_cart(user_id: str):
    db = Database.get_db()
    db.carts.delete_one({"user_id": user_id})
    return {"message": "🛒 Cart cleared"}

@router.delete("/{user_id}/{product_id}")
def remove_item(user_id: str, product_id: str):
    db = Database.get_db()
    db.carts.update_one({"user_id": user_id}, {"$pull": {"items": {"product_id": product_id}}})
    return {"message": "🗑️ Removed"}

@router.put("/{user_id}/{product_id}")
def update_quantity(user_id: str, product_id: str, quantity: int):
    db = Database.get_db()
    db.carts.update_one(
        {"user_id": user_id, "items.product_id": product_id},
        {"$set": {"items.$.quantity": quantity}}
    )
    return {"message": "🔄 Updated"}

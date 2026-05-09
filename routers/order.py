# backend/routers/orders.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from bson import ObjectId
from database import Database
from datetime import datetime

router = APIRouter(prefix="/api/orders", tags=["orders"])

class OrderCreate(BaseModel):
    items: list
    total: float

@router.post("/")
def create_order(order: OrderCreate):
    db = Database.get_db()
    orders = db.orders
    
    order_data = {
        "items": order.items,
        "total": order.total,
        "status": "confirmed",
        "created_at": datetime.utcnow()
    }
    
    result = orders.insert_one(order_data)
    print(f"✅ Order confirmed: ${order.total} ({len(order.items)} items)")
    return {"id": str(result.inserted_id), "message": "Order confirmed!"}

@router.get("/")
def get_orders():
    db = Database.get_db()
    orders = db.orders
    all_orders = list(orders.find().sort("created_at", -1).limit(10))
    
    result = []
    for o in all_orders:
        order = o.copy()
        order["id"] = str(order.pop("_id"))
        result.append(order)
    
    return result

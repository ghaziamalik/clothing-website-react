# backend/routers/auth.py
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from database import Database
from datetime import datetime
from bson import ObjectId

router = APIRouter(prefix="/auth", tags=["auth"])

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    role: str = "user"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

@router.post("/register")
def register(user: UserCreate):
    db = Database.get_db()
    users = db.users
    
    if users.find_one({"email": user.email}):
        raise HTTPException(400, "Email already exists")
    
    result = users.insert_one({
        "email": user.email,
        "password": user.password,  
        "role": user.role,
        "created_at": datetime.utcnow()
    })
    
    print(f"👤 Registered: {user.email} ({user.role})")
    return {"id": str(result.inserted_id), "email": user.email, "role": user.role}

@router.post("/login")
def login(data: UserLogin):
    db = Database.get_db()
    users = db.users
    
    user = users.find_one({"email": data.email})
    if not user or user["password"] != data.password:
        raise HTTPException(401, "Invalid credentials")
    
    print(f"🔐 Login: {data.email} ({user['role']})")
    return {"id": str(user["_id"]), "email": user["email"], "role": user["role"]}

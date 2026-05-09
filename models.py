from pydantic import BaseModel, EmailStr
from typing import Optional, List
from bson import ObjectId
from datetime import datetime

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    role: str = "user"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: str
    email: EmailStr
    role: str

class ProductCreate(BaseModel):
    name: str
    price: float
    category: str
    image: str
    description: str = ""

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    category: Optional[str] = None
    image: Optional[str] = None
    description: Optional[str] = None

class ProductOut(BaseModel):
    id: str
    name: str
    price: float
    category: str
    image: str
    description: str

class OrderCreate(BaseModel):
    user_id: str
    items: List[dict]
    total: float
    status: str = "pending"

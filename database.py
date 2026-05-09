from pymongo import MongoClient
from contextlib import contextmanager

class Database:
    _client = None
    _db = None
    
    @classmethod
    def get_db(cls):
        if cls._db is None:
            cls._client = MongoClient('mongodb://localhost:27017/')
            cls._db = cls._client['fashionhub']
        return cls._db
    
    @classmethod
    @contextmanager
    def get_session(cls):
        db = cls.get_db()
        try:
            yield db
        finally:
            pass

def init_db():
    """Initialize database and create test data"""
    db = Database.get_db()
    # Test users
    if db.users.count_documents({}) == 0:
        db.users.insert_many([
            {"email": "admin@admin.com", "password": "admin123", "role": "admin", "created_at": {"$date": "2025-01-01"}},
            {"email": "user@user.com", "password": "user123", "role": "user", "created_at": {"$date": "2025-01-01"}}
        ])
        print("✅ Test users created!")
    
    # Test products
    if db.products.count_documents({}) == 0:
        db.products.insert_many([
            {"name": "Premium T-Shirt", "price": 29.99, "category": "men", "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300"},
            {"name": "Summer Dress", "price": 49.99, "category": "women", "image": "https://images.unsplash.com/photo-1487222474749-6d22f09e2def?w=300"},
            {"name": "Kids Hoodie", "price": 24.99, "category": "kids", "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"}
        ])
        print("✅ Test products created!")
    
    if db.carts.count_documents({}) == 0:
        print("✅ Test carts structure ready!")

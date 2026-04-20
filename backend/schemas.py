from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    phone: str
    address: str

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    phone: str
    address: str
    
    class Config:
        from_attributes = True

class MenuItemCreate(BaseModel):
    name: str
    description: str
    price: float
    category: str

class MenuItemResponse(BaseModel):
    id: int
    name: str
    description: str
    price: float
    category: str
    available: bool
    
    class Config:
        from_attributes = True

class RestaurantCreate(BaseModel):
    name: str
    description: str
    address: str
    delivery_time: int

class RestaurantResponse(BaseModel):
    id: int
    name: str
    description: str
    address: str
    rating: float
    delivery_time: int
    menu_items: List[MenuItemResponse] = []
    
    class Config:
        from_attributes = True

class OrderItemCreate(BaseModel):
    menu_item_id: int
    quantity: int

class OrderCreate(BaseModel):
    restaurant_id: int
    items: List[OrderItemCreate]
    delivery_address: str

class OrderItemResponse(BaseModel):
    id: int
    menu_item_id: int
    quantity: int
    price: float
    
    class Config:
        from_attributes = True

class OrderResponse(BaseModel):
    id: int
    user_id: int
    restaurant_id: int
    total_price: float
    status: str
    delivery_address: str
    created_at: datetime
    items: List[OrderItemResponse] = []
    
    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

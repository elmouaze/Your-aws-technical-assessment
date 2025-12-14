"""Pydantic schemas for request/response validation"""
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    """Schema for creating a user"""
    firstname: str
    lastname: str
    email: EmailStr
    phone_number: Optional[str] = None
    title: Optional[str] = None
    bio: Optional[str] = None

class UserUpdate(BaseModel):
    """Schema for updating a user"""
    firstname: Optional[str] = None
    lastname: Optional[str] = None
    email: Optional[EmailStr] = None
    phone_number: Optional[str] = None
    title: Optional[str] = None
    bio: Optional[str] = None

class UserResponse(BaseModel):
    """Schema for user response"""
    id: int
    firstname: str
    lastname: str
    email: str
    phone_number: Optional[str]
    title: Optional[str]
    bio: Optional[str]
    createdAt: datetime
    
    class Config:
        from_attributes = True

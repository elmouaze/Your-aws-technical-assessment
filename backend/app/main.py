"""FastAPI application with user management endpoints"""
from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import os

from app.database import engine, get_db, Base
from app.models import User
from app.schemas import UserCreate, UserUpdate, UserResponse

API_DESCRIPTION = (
    "User Management API exposing CRUD operations over a MySQL store. "
    "Includes OpenAPI docs for assessment compliance."
)
OPENAPI_TAGS = [
    {
        "name": "users",
        "description": "Create, list, update, and delete users",
    },
    {
        "name": "health",
        "description": "Health and readiness checks",
    },
]

# Create database tables
Base.metadata.create_all(bind=engine)

# Environment variables
ENV = os.getenv("ENV", "development")
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")

# Initialize FastAPI
app = FastAPI(
    title="User Management API",
    description=API_DESCRIPTION,
    version="1.0.0",
    openapi_tags=OPENAPI_TAGS,
    docs_url="/docs" if ENV == "development" else None,
    redoc_url="/redoc" if ENV == "development" else None,
)

# Configure CORS with environment variable
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check
@app.get("/", tags=["health"], summary="API liveness")
def root():
    return {
        "message": "User Management API",
        "docs": "/docs" if ENV == "development" else None,
    }

# GET /users - Get all users
@app.get("/users", response_model=List[UserResponse], tags=["users"], summary="List users")
def get_all_users(db: Session = Depends(get_db)):
    """Retrieve all users"""
    users = db.query(User).all()
    return users

# GET /users/{id} - Get single user
@app.get("/users/{user_id}", response_model=UserResponse, tags=["users"], summary="Get user")
def get_user(user_id: int, db: Session = Depends(get_db)):
    """Retrieve a single user by ID"""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with id {user_id} not found"
        )
    return user

# POST /users - Create user
@app.post("/users", response_model=UserResponse, status_code=status.HTTP_201_CREATED, tags=["users"], summary="Create user")
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    """Create a new user"""
    # Check if email already exists
    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create new user
    db_user = User(**user.model_dump())
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

# PUT /users/{id} - Update user
@app.put("/users/{user_id}", response_model=UserResponse, tags=["users"], summary="Update user")
def update_user(user_id: int, user: UserUpdate, db: Session = Depends(get_db)):
    """Update an existing user"""
    # Find user
    db_user = db.query(User).filter(User.id == user_id).first()
    if not db_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with id {user_id} not found"
        )
    
    # Check if email is being changed to an existing email
    if user.email and user.email != db_user.email:
        existing_user = db.query(User).filter(User.email == user.email).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
    
    # Update only provided fields
    update_data = user.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_user, field, value)
    
    db.commit()
    db.refresh(db_user)
    return db_user

# DELETE /users/{id} - Delete user
@app.delete("/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT, tags=["users"], summary="Delete user")
def delete_user(user_id: int, db: Session = Depends(get_db)):
    """Delete a user"""
    db_user = db.query(User).filter(User.id == user_id).first()
    if not db_user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"User with id {user_id} not found"
        )
    
    db.delete(db_user)
    db.commit()
    return None

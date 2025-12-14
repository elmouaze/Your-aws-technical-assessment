# Backend - FastAPI User Management API

A RESTful API built with FastAPI for managing users with full CRUD operations. Features automatic API documentation, MySQL database integration, and comprehensive error handling.

## 🏗️ Architecture

```
FastAPI Application
├── main.py          → API routes & CORS configuration
├── database.py      → SQLAlchemy engine & session management
├── models.py        → Database table definitions (ORM)
└── schemas.py       → Pydantic models for validation
```

## 🚀 Tech Stack

- **FastAPI** (v0.104.1) - Modern, fast web framework for building APIs
- **SQLAlchemy** (v2.0.23) - SQL toolkit and Object-Relational Mapping
- **Pydantic** (v2.5.0) - Data validation using Python type annotations
- **PyMySQL** (v1.1.0) - Pure-Python MySQL client library
- **Uvicorn** (v0.24.0) - Lightning-fast ASGI server
- **python-dotenv** (v1.0.0) - Environment variable management

## 📁 Directory Structure

```
backend/
├── app/
│   ├── __init__.py      # Package initializer
│   ├── main.py          # FastAPI application & endpoints
│   ├── database.py      # Database connection & session
│   ├── models.py        # SQLAlchemy User model
│   └── schemas.py       # Pydantic schemas (validation)
├── requirements.txt     # Python dependencies
├── seed_data.sql        # Mock data for testing
├── .env                 # Environment variables (DB credentials)
├── Dockerfile           # Docker image configuration
└── README.md            # This file
```

## 📦 File Descriptions

### `app/main.py`
- **Purpose**: Core FastAPI application with all API endpoints
- **Key Features**:
  - 5 RESTful endpoints for user CRUD operations
  - CORS middleware configuration
  - Automatic OpenAPI/Swagger documentation
  - Error handling (404, 400, 500)
  - Dependency injection for database sessions

### `app/database.py`
- **Purpose**: Database connection and session management
- **Components**:
  - SQLAlchemy engine creation
  - Session factory configuration
  - Database dependency provider (`get_db()`)
  - Connection pooling with `pool_pre_ping`

### `app/models.py`
- **Purpose**: SQLAlchemy ORM models
- **User Model**:
  - Maps Python class to MySQL `users` table
  - Defines column types and constraints
  - Includes relationships and indexes

### `app/schemas.py`
- **Purpose**: Request/response validation with Pydantic
- **Schemas**:
  - `UserCreate` - Validates POST requests
  - `UserUpdate` - Validates PUT requests (all optional)
  - `UserResponse` - Structures API responses

## 🔌 API Endpoints

### 1. Get All Users
```http
GET /api/users
```
**Response**: Array of all users with full details

**Example**:
```bash
curl http://localhost:8000/api/users
```

---

### 2. Get Single User
```http
GET /api/users/{id}
```
**Parameters**: 
- `id` (integer) - User ID

**Response**: 
- `200 OK` - User object
- `404 Not Found` - User doesn't exist

**Example**:
```bash
curl http://localhost:8000/api/users/1
```

---

### 3. Create User
```http
POST /api/users
Content-Type: application/json
```

**Request Body**:
```json
{
  "firstname": "Ahmed",
  "lastname": "Bennani",
  "email": "ahmed.bennani@example.com",
  "phone_number": "+212 6 12 34 56 78",
  "title": "Software Engineer",
  "bio": "Passionate developer"
}
```

**Response**: 
- `201 Created` - New user object with assigned ID
- `400 Bad Request` - Email already exists or validation error

**Example**:
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "Ahmed",
    "lastname": "Bennani",
    "email": "ahmed@example.com"
  }'
```

---

### 4. Update User
```http
PUT /api/users/{id}
Content-Type: application/json
```

**Parameters**: 
- `id` (integer) - User ID

**Request Body** (all fields optional):
```json
{
  "firstname": "Ahmed",
  "title": "Senior Developer"
}
```

**Response**: 
- `200 OK` - Updated user object
- `404 Not Found` - User doesn't exist
- `400 Bad Request` - Email conflict

**Example**:
```bash
curl -X PUT http://localhost:8000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Senior Engineer"}'
```

---

### 5. Delete User
```http
DELETE /api/users/{id}
```

**Parameters**: 
- `id` (integer) - User ID

**Response**: 
- `204 No Content` - Successfully deleted
- `404 Not Found` - User doesn't exist

**Example**:
```bash
curl -X DELETE http://localhost:8000/api/users/1
```

## 🛠️ Setup & Installation

### Prerequisites
- Python 3.11 or higher
- MySQL 8.0 or higher
- pip (Python package manager)

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Database
Create `.env` file (or update existing):
```env
DATABASE_URL=mysql+pymysql://root:rootpassword@localhost:3306/usersdb
```

### 3. Setup MySQL Database
```bash
# Start MySQL service
sudo service mysql start

# Create database
sudo mysql -e "CREATE DATABASE usersdb;"

# Configure root password
sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'rootpassword';"
```

### 4. Seed Database (Optional)
Insert 15 mock users:
```bash
python3 -c "
from app.database import SessionLocal, engine
from app.models import Base
Base.metadata.create_all(bind=engine)
"
```

Or use SQL file:
```bash
mysql -u root -p usersdb < seed_data.sql
```

### 5. Run Development Server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Server runs at: **http://localhost:8000**

## 📖 API Documentation

FastAPI automatically generates interactive API documentation:

### Swagger UI (Interactive)
**URL**: http://localhost:8000/docs

Features:
- Test endpoints directly in browser
- View request/response schemas
- See validation requirements
- Execute API calls with authentication

### ReDoc (Alternative)
**URL**: http://localhost:8000/redoc

Features:
- Clean, modern documentation layout
- Printable/exportable format
- Detailed schema descriptions

## 🗄️ Database Schema

**Table**: `users`

```sql
CREATE TABLE users (
    id           INTEGER      AUTO_INCREMENT PRIMARY KEY,
    firstname    VARCHAR(100) NOT NULL,
    lastname     VARCHAR(100) NOT NULL,
    email        VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(20)  NULL,
    title        VARCHAR(100) NULL,
    bio          TEXT         NULL,
    createdAt    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_email ON users(email);
```

## 🧪 Testing

### Using curl
```bash
# Test health check
curl http://localhost:8000/

# Get all users
curl http://localhost:8000/api/users

# Create user
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{"firstname":"Test","lastname":"User","email":"test@test.com"}'

# Update user
curl -X PUT http://localhost:8000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Senior Engineer"}'

# Delete user
curl -X DELETE http://localhost:8000/api/users/1
```

### Using Python requests
```python
import requests

# Get all users
response = requests.get("http://localhost:8000/api/users")
print(response.json())

# Create user
new_user = {
    "firstname": "Test",
    "lastname": "User",
    "email": "test@example.com"
}
response = requests.post("http://localhost:8000/api/users", json=new_user)
print(response.status_code, response.json())
```

## 🐛 Troubleshooting

### Database Connection Error
```
sqlalchemy.exc.OperationalError: (pymysql.err.OperationalError) (2002)
```
**Solution**:
```bash
sudo service mysql start
```

### Authentication Error
```
(pymysql.err.OperationalError) (1698, "Access denied for user 'root'@'localhost'")
```
**Solution**:
```bash
sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'rootpassword';"
```

### Port Already in Use
```
ERROR: [Errno 98] Address already in use
```
**Solution**:
```bash
lsof -ti:8000 | xargs kill -9
```

### Module Import Error
```
ModuleNotFoundError: No module named 'fastapi'
```
**Solution**:
```bash
pip install -r requirements.txt
```

## 🔒 Security Considerations

- **CORS**: Currently set to `allow_origins=["*"]` for development. Update for production:
  ```python
  allow_origins=["https://yourdomain.com"]
  ```

- **Environment Variables**: Never commit `.env` to version control

- **SQL Injection**: Protected via SQLAlchemy parameterized queries

- **Input Validation**: Enforced by Pydantic schemas

## 🚀 Production Deployment

### Using Docker
```bash
docker build -t user-api .
docker run -p 8000:8000 user-api
```

### Environment Variables for Production
```env
DATABASE_URL=mysql+pymysql://user:password@prod-db-host:3306/usersdb
```

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLAlchemy ORM Tutorial](https://docs.sqlalchemy.org/en/20/orm/)
- [Pydantic Validation](https://docs.pydantic.dev/)
- [MySQL Python Connector](https://github.com/PyMySQL/PyMySQL)

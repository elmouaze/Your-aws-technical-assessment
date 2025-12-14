# User Management Application

A full-stack user management system built with React, FastAPI, and MySQL. This application provides a complete CRUD interface for managing users with a modern, responsive UI.

## 🏗️ Architecture

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   Frontend      │ ───► │   Backend API   │ ───► │   MySQL DB      │
│   React + Vite  │      │   FastAPI       │      │   (Port 3306)   │
│   (Port 8080)   │ ◄─── │   (Port 8000)   │ ◄─── │                 │
└─────────────────┘      └─────────────────┘      └─────────────────┘
```

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Reusable component library
- **React Router** - Client-side routing
- **Sonner** - Toast notifications

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **Pydantic** - Data validation using Python type hints
- **PyMySQL** - MySQL database driver
- **Uvicorn** - ASGI server

### Database
- **MySQL 8.0** - Relational database

## 📁 Project Structure

```
Your-aws-technical-assessment/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── layout/     # Header, Layout components
│   │   │   ├── ui/         # Reusable UI components
│   │   │   └── users/      # User-specific components
│   │   ├── pages/          # Page components (UserList, UserDetails)
│   │   ├── services/       # API service layer
│   │   ├── types/          # TypeScript type definitions
│   │   └── hooks/          # Custom React hooks
│   ├── package.json        # Dependencies
│   └── vite.config.ts      # Vite configuration with API proxy
│
├── backend/                 # FastAPI backend application
│   ├── app/
│   │   ├── main.py         # FastAPI app and endpoints
│   │   ├── database.py     # Database connection setup
│   │   ├── models.py       # SQLAlchemy ORM models
│   │   └── schemas.py      # Pydantic validation schemas
│   ├── requirements.txt    # Python dependencies
│   ├── seed_data.sql       # Initial database seed data
│   └── .env                # Environment variables
│
└── README.md               # This file
```

## 🔌 API Endpoints

| Method | Endpoint           | Description          |
|--------|-------------------|----------------------|
| GET    | `/api/users`      | Get all users        |
| GET    | `/api/users/{id}` | Get user by ID       |
| POST   | `/api/users`      | Create new user      |
| PUT    | `/api/users/{id}` | Update user          |
| DELETE | `/api/users/{id}` | Delete user          |

## 🗄️ Database Schema

**Table: users**

| Column       | Type         | Constraints              |
|--------------|--------------|--------------------------|
| id           | INTEGER      | PRIMARY KEY, AUTO_INCREMENT |
| firstname    | VARCHAR(100) | NOT NULL                 |
| lastname     | VARCHAR(100) | NOT NULL                 |
| email        | VARCHAR(255) | NOT NULL, UNIQUE         |
| phone_number | VARCHAR(20)  | NULLABLE                 |
| title        | VARCHAR(100) | NULLABLE                 |
| bio          | TEXT         | NULLABLE                 |
| createdAt    | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP |

## 🛠️ Setup & Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **Python** (v3.11 or higher)
- **MySQL** (v8.0 or higher)

### 1. Clone Repository
```bash
git clone https://github.com/elmouaze/Your-aws-technical-assessment.git
cd Your-aws-technical-assessment
```

### 2. Backend Setup
```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Configure database (update .env if needed)
# Default: DATABASE_URL=mysql+pymysql://root:rootpassword@localhost:3306/usersdb

# Start MySQL and create database
sudo service mysql start
sudo mysql -e "CREATE DATABASE usersdb;"
sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'rootpassword';"

# Seed the database (15 users including Moroccan names)
python3 -c "
from app.database import SessionLocal, engine
from app.models import Base, User

Base.metadata.create_all(bind=engine)
db = SessionLocal()
# (Seed data will be inserted automatically)
db.close()
"

# Run backend server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: **http://localhost:8000**
API docs at: **http://localhost:8000/docs**

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will be available at: **http://localhost:8080**

## 🎯 Features

### User List Page
- Display all users in a responsive card grid
- Search and filter functionality
- Create new user with modal form
- Click on user to view details

### User Details Page
- View complete user information
- Edit user details inline
- Delete user with confirmation dialog
- Navigate back to user list

### Form Validation
- Email format validation
- Required fields enforcement
- Real-time error feedback
- Duplicate email prevention

## 🧪 Testing the Application

### Test Backend API
```bash
# Get all users
curl http://localhost:8000/api/users

# Get specific user
curl http://localhost:8000/api/users/1

# Create user
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{"firstname":"Test","lastname":"User","email":"test@example.com"}'
```

### Access API Documentation
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🐛 Troubleshooting

### MySQL Connection Issues
```bash
# Check if MySQL is running
sudo service mysql status

# Start MySQL
sudo service mysql start

# Fix authentication
sudo mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'rootpassword';"
```

### Port Already in Use
```bash
# Kill process on port 8000 (backend)
lsof -ti:8000 | xargs kill -9

# Kill process on port 8080 (frontend)
lsof -ti:8080 | xargs kill -9
```

### Frontend Not Connecting to Backend
- Ensure backend is running on port 8000
- Check Vite proxy configuration in `vite.config.ts`
- Verify CORS settings in `backend/app/main.py`

## 📝 Environment Variables

### Backend (.env)
```env
DATABASE_URL=mysql+pymysql://root:rootpassword@localhost:3306/usersdb
```

## 🔒 Security Notes

- CORS is currently set to allow all origins (`*`) for development
- In production, update CORS origins to specific domains
- Use environment variables for sensitive data
- Implement authentication/authorization for production use

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)
- [Vite Documentation](https://vitejs.dev/)

## 👨‍💻 Author

Built as part of the youraws technical assessment.

## 📄 License

This project is for assessment purposes.
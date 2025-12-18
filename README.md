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
│   └── Dockerfile          # Docker configuration
# User Management App

A lightweight user CRUD experience with a FastAPI backend, MySQL persistence, and a React + Tailwind frontend served through Nginx. Both services are published as Docker images so the full stack runs anywhere Docker Compose is available.

## Stack Overview
- Frontend: React 18, Vite, Tailwind CSS, shadcn/ui, served by Nginx.
- Backend: FastAPI, SQLAlchemy ORM, Pydantic models, Uvicorn ASGI server.
- Database: MySQL 8.0 with SQLAlchemy migrations handled automatically on boot.

## Published Images
| Service | Image | Tag |
| --- | --- | --- |
| Backend | `elmouaze/youraws-backend` | `1.0.2` |
| Frontend | `elmouaze/youraws-frontend` | `1.0.3` |

Keep `.env` updated with values that match your database password and allowed CORS origin. At minimum:
```
MYSQL_ROOT_PASSWORD=change-me
MYSQL_DATABASE=users
MYSQL_USER=admin
MYSQL_PASSWORD=change-me
BACKEND_PORT=8000
FRONTEND_PORT=80
API_BASE_URL=http://backend:8000
```

## Running with Docker Compose (local or remote)
1. Copy `docker-compose.yml` and your `.env` to the target machine.
2. Ensure Docker Engine and Docker Compose plugin are installed (`docker --version`, `docker compose version`).
3. Pull and start everything:
  ```bash
  docker compose pull
  docker compose up -d
  docker compose logs -f
  ```
4. Visit `http://localhost` (or the host IP) once the frontend container reports `healthy`.

### Cloud Deployment Checklist
- Open inbound TCP/80 on the VM firewall / cloud security group.
- (Optional) Attach a domain + TLS terminator in front of the frontend container.
- Use `docker compose ps` to confirm all containers are healthy after restarts.
- Backup the `mysql-data` volume if long-term retention is required.

## Useful Endpoints
- `GET /health` (backend) — readiness probe.
- `GET /api/users` — list users.
- `GET /docs` — FastAPI Swagger UI (interactive testing in any environment).
- Frontend SPA served at `/`.

## Troubleshooting
- **MySQL not ready**: backend waits for the DB health check; if it keeps crashing, inspect `docker compose logs mysql`.
- **Frontend API errors**: confirm `API_BASE_URL` points to `http://backend:8000` inside the compose network.
- **Port already in use**: change `FRONTEND_PORT` in `.env` and re-run `docker compose up -d`.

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

Built as part of the youraws technical assessment By elmouaze.

## 📄 License

This project is for assessment purposes.
.PHONY: help up down restart build clean prune logs ps shell-backend shell-frontend

# Default target
help:
	@echo "Available commands:"
	@echo "  make up          - Start all containers"
	@echo "  make down        - Stop all containers"
	@echo "  make restart     - Restart all containers"
	@echo "  make build       - Build all images"
	@echo "  make clean       - Stop containers and remove volumes"
	@echo "  make prune       - Remove all unused Docker resources"
	@echo "  make logs        - Show logs from all containers"
	@echo "  make ps          - List running containers"
	@echo "  make shell-backend  - Open shell in backend container"
	@echo "  make shell-frontend - Open shell in frontend container"

# Start all containers

up:
	@echo "🚀 Starting all containers..."
	docker-compose up -d
	@echo "✅ All containers started!"
	@docker-compose ps

# Stop all containers
down:
	@echo "🛑 Stopping all containers..."
	docker-compose down
	@echo "✅ All containers stopped!"

# Restart all containers
restart: down up

# Build all images
build:
	@echo "🔨 Building all images..."
	docker-compose build
	@echo "✅ Build complete!"

# Stop containers and remove volumes
clean:
	@echo "🧹 Cleaning up containers and volumes..."
	docker-compose down -v
	@echo "✅ Cleanup complete!"

# Remove all unused Docker resources (images, containers, volumes, cache)
prune:
	@echo "🗑️  Pruning Docker system..."
	docker system prune -af --volumes
	@echo "✅ Prune complete!"

# Show logs from all containers
logs:
	docker-compose logs -f

# List running containers
ps:
	docker-compose ps

# Open shell in backend container
shell-backend:
	docker-compose exec backend /bin/sh

# Open shell in frontend container
shell-frontend:
	docker-compose exec frontend /bin/sh

shell-database:
# Access MySQL shell
	docker-compose exec mysql mysql -u root -prootpassword 

# Rebuild and restart
rebuild: clean build up
	@echo "✅ Rebuild and restart complete!"

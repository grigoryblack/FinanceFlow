#!/bin/bash

echo "🚀 Setting up FinanceFlow development environment..."

# Copy environment file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
fi

# Build and start containers
echo "🐳 Building and starting Docker containers..."
docker-compose up --build -d

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Generate Prisma client and push schema
echo "🗄️ Setting up database..."
docker-compose exec app npx prisma generate
docker-compose exec app npx prisma db push

echo "✅ Setup complete!"
echo "🌐 Application is running at http://localhost:3000"
echo "🗄️ Database is running on localhost:5432"
echo ""
echo "To stop the application: docker-compose down"
echo "To view logs: docker-compose logs -f"

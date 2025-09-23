#!/bin/sh

echo "🚀 Starting FinanceFlow production server..."

# Wait for database to be ready
echo "⏳ Waiting for database..."
sleep 5

# Push database schema
echo "📊 Setting up database schema..."
npx prisma db push --accept-data-loss

# Start the Next.js application
echo "🌐 Starting Next.js server..."
node server.js

#!/bin/sh

echo "🚀 Starting FinanceFlow production server..."

# Run database migrations/push
echo "📊 Syncing database schema..."
npx prisma db push

# Start the Next.js application
echo "🌐 Starting Next.js server..."
node server.js

#!/bin/sh

echo "📊 Setting up database..."

# Run database push to sync schema
npx prisma db push

echo "✅ Database setup complete!"

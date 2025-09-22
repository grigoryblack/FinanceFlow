#!/bin/bash

echo "🚀 Preparing production deployment for FinanceFlow..."

# Create production environment file
echo "📝 Setting up production environment..."
cp .env.production .env

# Build production Docker image
echo "🐳 Building production Docker image..."
docker build -t financeflow-production .

echo "✅ Production build complete!"
echo ""
echo "📋 Next steps for Render.com deployment:"
echo "1. Push your code to GitHub repository"
echo "2. Connect repository to Render.com"
echo "3. Set environment variables in Render dashboard:"
echo "   DATABASE_URL=postgresql://root:ZJkW6R7a2Ne5zKRkSwOMCihoqOgpKDje@dpg-d38k2t15pdvs738lek30-a.oregon-postgres.render.com:5432/financeflow_bd36?schema=public"
echo "   NEXTAUTH_SECRET=your-production-secret"
echo "   NEXTAUTH_URL=https://your-app-name.onrender.com"
echo "4. Deploy using the Dockerfile"
echo ""
echo "🔧 Build Command: docker build -t financeflow ."
echo "🚀 Start Command: docker run -p \$PORT:3000 financeflow"

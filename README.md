# FinanceFlow

A modern Next.js application built with TypeScript, Prisma, and PostgreSQL, following Feature-Sliced Design architecture.

## 🚀 Features

- **Next.js 14+** with TypeScript and SSR
- **Feature-Sliced Design (FSD)** architecture
- **shadcn/ui** components
- **Prisma ORM** with PostgreSQL
- **Docker** containerization for development and production
- **CRUD API** for Post management
- **Modern UI** with Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, React, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **UI Library**: shadcn/ui
- **Containerization**: Docker & Docker Compose

## 📁 Project Structure (FSD)

```
src/
├── app/                 # Next.js App Router
│   ├── api/posts/      # API endpoints
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── entities/           # Business entities
│   └── post/          # Post entity
├── features/          # Application features
│   └── post-management/ # Post CRUD features
└── shared/            # Shared utilities
    ├── lib/           # Utilities and configurations
    └── ui/            # Reusable UI components
```

## 🐳 Development with Docker

### Prerequisites

- Docker and Docker Compose installed

### Setup

1. Clone the repository
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

3. Start the development environment:
   ```bash
   docker-compose up --build
   ```

This will start:
- **app** service: Next.js development server on http://localhost:3000
- **db** service: PostgreSQL database on port 5432

### Database Setup

The database will be automatically created. To run migrations:

```bash
docker-compose exec app npx prisma db push
```

## 🚀 Production Deployment

### Build Production Image

```bash
docker build -t financeflow .
```

### Environment Variables for Production

Set the following environment variables in Render.com dashboard:

```bash
DATABASE_URL="postgresql://root:ZJkW6R7a2Ne5zKRkSwOMCihoqOgpKDje@dpg-d38k2t15pdvs738lek30-a.oregon-postgres.render.com:5432/financeflow_bd36?schema=public"
NEXTAUTH_SECRET="your-production-secret-key"
NEXTAUTH_URL="https://your-app-name.onrender.com"
```

### Deploy to Render.com

1. Push your code to GitHub repository
2. Connect repository to Render.com
3. Create a new Web Service
4. Set the build command: `docker build -t financeflow .`
5. Set the start command: `docker run -p $PORT:3000 financeflow`
6. Add the environment variables above
7. Deploy!

**Quick Production Setup:**
```bash
./scripts/deploy-production.sh
```

## 📝 API Endpoints

- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post
- `GET /api/posts/[id]` - Get a specific post
- `PUT /api/posts/[id]` - Update a post
- `DELETE /api/posts/[id]` - Delete a post

## 🎯 Usage

1. Open http://localhost:3000 in your browser
2. Use the form to create new posts
3. View all posts in the list
4. Delete posts using the trash icon

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Run database migrations
npm run db:studio    # Open Prisma Studio
```

## 🏗️ Architecture Notes

This project follows **Feature-Sliced Design (FSD)** methodology:

- **app/**: Application layer (routing, global configs)
- **entities/**: Business entities (Post model, services)
- **features/**: User-facing features (Post management)
- **shared/**: Reusable code (UI components, utilities)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with Docker
5. Submit a pull request

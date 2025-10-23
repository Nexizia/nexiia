# VirtuFutura Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **PostgreSQL** 14+ ([Download](https://www.postgresql.org/download/))
- **npm** or **yarn** package manager

## Database Setup

1. **Create a PostgreSQL database:**
   ```bash
   createdb virtufutura
   ```

2. **Or using psql:**
   ```sql
   psql -U postgres
   CREATE DATABASE virtufutura;
   \q
   ```

## Backend Setup

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure your `.env` file:**
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/virtufutura?schema=public"
   JWT_SECRET="your-super-secret-jwt-key"
   JWT_REFRESH_SECRET="your-super-secret-refresh-key"
   ANTHROPIC_API_KEY="your-anthropic-api-key"
   PORT=5000
   NODE_ENV="development"
   CORS_ORIGIN="http://localhost:5173"
   ```

   **Important:** Replace the following:
   - `user:password` with your PostgreSQL credentials
   - `your-super-secret-jwt-key` with a random secure string
   - `your-anthropic-api-key` with your actual Anthropic API key ([Get one here](https://console.anthropic.com/))

5. **Generate Prisma Client:**
   ```bash
   npm run prisma:generate
   ```

6. **Run database migrations:**
   ```bash
   npm run prisma:migrate
   ```

7. **Start the backend server:**
   ```bash
   npm run dev
   ```

   The server should now be running on `http://localhost:5000`

## Frontend Setup

1. **Open a new terminal and navigate to the client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file (optional):**
   ```bash
   cp .env.example .env
   ```

   The default API URL is already configured to work with the backend.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The application should now be running on `http://localhost:5173`

## Accessing the Application

1. **Open your browser and navigate to:**
   ```
   http://localhost:5173
   ```

2. **Create a new account:**
   - Click "Start Your Journey" or navigate to `/signup`
   - Fill in your details
   - Complete the onboarding process

3. **Explore VirtuFutura:**
   - Take the philosophical assessment
   - Browse learning paths
   - Chat with the AI assistant
   - Track your progress

## Optional: Prisma Studio

To view and manage your database with a GUI:

```bash
cd server
npm run prisma:studio
```

This will open Prisma Studio at `http://localhost:5555`

## Troubleshooting

### Database Connection Issues

If you encounter database connection errors:

1. **Check PostgreSQL is running:**
   ```bash
   # On macOS with Homebrew
   brew services list

   # On Linux
   sudo systemctl status postgresql
   ```

2. **Verify your DATABASE_URL:**
   - Ensure the username, password, and database name are correct
   - Test connection with: `psql -U username -d virtufutura`

### Port Already in Use

If port 5000 or 5173 is already in use:

1. **Change the backend port in `server/.env`:**
   ```env
   PORT=5001
   ```

2. **Change the frontend port in `client/vite.config.ts`:**
   ```typescript
   server: {
     port: 5174,
     // ...
   }
   ```

### Anthropic API Issues

If the AI assistant isn't working:

1. **Verify your API key is correct**
2. **Check your API usage limits** at the Anthropic Console
3. **Ensure your API key has proper permissions**

## Development Scripts

### Backend (server/)
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio

### Frontend (client/)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Next Steps

After setup, consider:

1. **Exploring the codebase structure**
2. **Adding seed data for learning paths** (create `server/prisma/seed.ts`)
3. **Customizing the philosophical content**
4. **Setting up tests**
5. **Configuring CI/CD**

## Support

For issues or questions:
- Check the [README.md](./README.md) for project overview
- Review the code comments for implementation details
- Create an issue in the repository

---

Happy philosophical journey! 🌟

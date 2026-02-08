# Full Stack Todo App

This is a full-stack todo application with authentication built using Next.js for the frontend and FastAPI for the backend.

## Project Structure

- `todo_app/` - Next.js frontend application
- `backend/` - FastAPI backend application

## Running the Application

### Frontend (Next.js)

The frontend is already running on port 3000.

1. Navigate to the frontend directory:
   ```bash
   cd todo_app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Visit `http://localhost:3000` in your browser.

### Backend (FastAPI)

The backend is intended to run on port 8000 but has import issues that need to be resolved.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the backend server:
   ```bash
   cd src
   uvicorn main:app --reload --port 8000
   ```

**Note:** There are currently import issues in the backend that prevent it from starting properly. The main issues are related to relative imports and the project structure. These need to be fixed for the backend to run correctly.

## Known Issues

1. **Backend Import Issues**: The backend has relative import issues that prevent it from starting. The project structure needs to be adjusted to properly handle imports.

2. **Authentication Configuration**: The frontend expects the backend to be running on `http://localhost:8000`, but since the backend isn't running, authentication will fail.

## Environment Variables

### Frontend (todo_app/.env.local)
```
AUTH_SECRET=V-irBFrhvPG3xA2GTvYok05It0HGPlZVN0IB7waNuqs
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Backend (backend/.env)
```
DATABASE_URL=postgresql://neondb_owner:npg_kOIg02lRLQjN@ep-square-feather-ahu9wae0-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require
SECRET_KEY=V-irBFrhvPG3xA2GTvYok05It0HGPlZVN0IB7waNuqs
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## How to Fix Backend Import Issues

1. Convert relative imports to absolute imports throughout the backend codebase
2. Ensure proper Python packaging with __init__.py files
3. Update the project structure to support the import system being used

## Troubleshooting

If the frontend shows an error about `useAuth()` being called from the server, this is because the authentication system is trying to initialize but can't connect to the backend API.
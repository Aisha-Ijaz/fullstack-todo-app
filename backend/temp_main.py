from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Todo App API",
    version="1.0.0",
    description="Todo App API - Secure task management system"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo App API", "version": "1.0.0"}

# For now, let's not include the API routes to see if the server starts
# Later we can add them back once we resolve the import issues
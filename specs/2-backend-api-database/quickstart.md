# Quickstart Guide: Backend API & Database

## Setting Up the Backend

### 1. Project Structure

First, create the backend directory structure:

```bash
backend/
├── src/
│   ├── __init__.py
│   ├── main.py          # FastAPI application entry point
│   ├── config.py        # Configuration settings
│   ├── database.py      # Database connection and session setup
│   ├── models/          # SQLModel models
│   │   ├── __init__.py
│   │   ├── user.py
│   │   └── task.py
│   ├── schemas/         # Pydantic schemas for request/response
│   │   ├── __init__.py
│   │   ├── user.py
│   │   └── task.py
│   ├── api/             # API routes
│   │   ├── __init__.py
│   │   ├── deps.py      # Dependency injection
│   │   └── v1/          # API version 1
│   │       ├── __init__.py
│   │       ├── auth.py
│   │       └── tasks.py
│   ├── services/        # Business logic
│   │   ├── __init__.py
│   │   └── task_service.py
│   └── middleware/      # Custom middleware
│       ├── __init__.py
│       └── auth_middleware.py
├── requirements.txt     # Python dependencies
└── alembic/             # Database migration files
    └── env.py
```

### 2. Install Dependencies

```bash
pip install fastapi uvicorn sqlmodel psycopg2-binary python-jose[cryptography] passlib[bcrypt] python-multipart
```

### 3. Database Configuration

Create the database connection in `backend/src/database.py`:

```python
from sqlmodel import create_engine
from .config import settings

# Database engine
engine = create_engine(settings.database_url, echo=True)

def get_session():
    with Session(engine) as session:
        yield session
```

### 4. SQLModel Models

Define the Task model in `backend/src/models/task.py`:

```python
from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING
from uuid import UUID, uuid4
from datetime import datetime

if TYPE_CHECKING:
    from .user import User

class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = Field(default=None)
    completed: bool = Field(default=False)
    due_date: Optional[datetime] = Field(default=None)

class Task(TaskBase, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    user_id: UUID = Field(foreign_key="user.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    # Relationship to user
    user: "User" = Relationship(back_populates="tasks")

class TaskCreate(TaskBase):
    pass

class TaskRead(TaskBase):
    id: UUID
    user_id: UUID
    created_at: datetime
    updated_at: datetime

class TaskUpdate(SQLModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)
    description: Optional[str] = Field(default=None)
    completed: Optional[bool] = Field(default=None)
    due_date: Optional[datetime] = Field(default=None)
```

### 5. JWT Authentication Middleware

Create the authentication middleware in `backend/src/middleware/auth_middleware.py`:

```python
from fastapi import HTTPException, Request, Depends
from fastapi.security.http import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt
from .config import settings
from uuid import UUID

security = HTTPBearer()

async def get_current_user_id(
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> UUID:
    credentials_exception = HTTPException(
        status_code=401,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(
            credentials.credentials, 
            settings.secret_key, 
            algorithms=[settings.algorithm]
        )
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
        user_id_uuid = UUID(user_id)
    except (JWTError, ValueError):
        raise credentials_exception
    
    return user_id_uuid
```

### 6. API Routes

Create the task API routes in `backend/src/api/v1/tasks.py`:

```python
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from uuid import UUID
from typing import List

from ...models.task import Task, TaskCreate, TaskRead, TaskUpdate
from ...database import get_session
from ...middleware.auth_middleware import get_current_user_id

router = APIRouter(prefix="/tasks", tags=["tasks"])

@router.post("/", response_model=TaskRead)
def create_task(
    task: TaskCreate,
    user_id: UUID = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    db_task = Task.from_orm(task)
    db_task.user_id = user_id
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

@router.get("/{task_id}", response_model=TaskRead)
def read_task(
    task_id: UUID,
    user_id: UUID = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.user_id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to access this task")
    return task

@router.get("/", response_model=List[TaskRead])
def read_tasks(
    user_id: UUID = Depends(get_current_user_id),
    session: Session = Depends(get_session),
    offset: int = 0,
    limit: int = 100
):
    tasks = session.exec(
        select(Task).where(Task.user_id == user_id).offset(offset).limit(limit)
    ).all()
    return tasks

@router.put("/{task_id}", response_model=TaskRead)
def update_task(
    task_id: UUID,
    task_update: TaskUpdate,
    user_id: UUID = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    db_task = session.get(Task, task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    if db_task.user_id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to update this task")
    
    update_data = task_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_task, field, value)
    
    db_task.updated_at = datetime.utcnow()
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

@router.delete("/{task_id}")
def delete_task(
    task_id: UUID,
    user_id: UUID = Depends(get_current_user_id),
    session: Session = Depends(get_session)
):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    if task.user_id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this task")
    
    session.delete(task)
    session.commit()
    return {"ok": True}
```

### 7. Main Application

Create the main application in `backend/src/main.py`:

```python
from fastapi import FastAPI
from .api.v1.tasks import router as tasks_router
from .config import settings

app = FastAPI(title=settings.app_name, version=settings.app_version)

# Include API routers
app.include_router(tasks_router)

@app.get("/")
def read_root():
    return {"Hello": "World"}
```

### 8. Running the Application

To run the backend:

```bash
cd backend
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`.
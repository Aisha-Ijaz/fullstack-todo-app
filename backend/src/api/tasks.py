from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select, and_
from uuid import UUID
from typing import List

from ..database import get_session
from ..middleware.auth_middleware import verify_jwt_token
from ..models.task_model import Task, TaskCreate, TaskRead, TaskUpdate
from ..models.user_model import User
from ..services.task_service import create_task, get_tasks, get_task, update_task, delete_task

# Alias the function to match expected name
get_current_user = verify_jwt_token


router = APIRouter()


@router.post("/", response_model=TaskRead)
def create_new_task(
    task: TaskCreate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new task for the authenticated user.
    """
    return create_task(session=session, task=task, user_id=current_user.id)


@router.get("/", response_model=List[TaskRead])
def read_tasks(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
    skip: int = 0,
    limit: int = 100
):
    """
    Retrieve tasks for the authenticated user with pagination.
    """
    return get_tasks(session=session, user_id=current_user.id, skip=skip, limit=limit)


@router.get("/{task_id}", response_model=TaskRead)
def read_task(
    task_id: UUID,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Retrieve a specific task by ID if it belongs to the authenticated user.
    """
    task = get_task(session=session, task_id=task_id, user_id=current_user.id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    return task


@router.put("/{task_id}", response_model=TaskRead)
def update_existing_task(
    task_id: UUID,
    task_update: TaskUpdate,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Update a specific task if it belongs to the authenticated user.
    """
    task = get_task(session=session, task_id=task_id, user_id=current_user.id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    return update_task(session=session, task=task, task_update=task_update)


@router.delete("/{task_id}")
def delete_existing_task(
    task_id: UUID,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete a specific task if it belongs to the authenticated user.
    """
    task = get_task(session=session, task_id=task_id, user_id=current_user.id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
    
    delete_task(session=session, task=task)
    return {"message": "Task deleted successfully"}
from sqlmodel import Session, select
from uuid import UUID
from typing import List

from ..models.task_model import Task, TaskCreate, TaskUpdate, TaskStatus
from ..models.user_model import User


def create_task(*, session: Session, task: TaskCreate, user_id: UUID) -> Task:
    """
    Create a new task for a specific user.
    """
    db_task = Task(
        title=task.title,
        description=task.description,
        completed=task.completed if task.completed is not None else False,
        due_date=task.due_date,
        status=task.status if task.status is not None else TaskStatus.TODO,
        user_id=user_id
    )
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task


def get_tasks(*, session: Session, user_id: UUID, skip: int = 0, limit: int = 100) -> List[Task]:
    """
    Get tasks for a specific user with pagination.
    """
    tasks = session.exec(
        select(Task).where(Task.user_id == user_id).offset(skip).limit(limit)
    ).all()
    return tasks


def get_task(*, session: Session, task_id: UUID, user_id: UUID) -> Task:
    """
    Get a specific task by ID if it belongs to the specified user.
    """
    task = session.exec(
        select(Task).where(Task.id == task_id, Task.user_id == user_id)
    ).first()
    return task


def update_task(*, session: Session, task: Task, task_update: TaskUpdate) -> Task:
    """
    Update a task with new values.
    """
    update_data = task_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(task, field, value)
    
    session.add(task)
    session.commit()
    session.refresh(task)
    return task


def delete_task(*, session: Session, task: Task) -> None:
    """
    Delete a task.
    """
    session.delete(task)
    session.commit()
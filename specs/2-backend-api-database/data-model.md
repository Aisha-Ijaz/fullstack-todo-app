# Data Model: Backend API & Database

## Task Entity
- **id**: UUID (Primary Key) - Unique identifier for the task
- **title**: String (required, max 255 chars) - Title of the task
- **description**: Text (optional) - Detailed description of the task
- **completed**: Boolean (default False) - Whether the task is completed
- **due_date**: DateTime (optional) - Deadline for the task
- **user_id**: UUID (Foreign Key) - Reference to the user who owns the task
- **created_at**: DateTime - Timestamp when the task was created
- **updated_at**: DateTime - Timestamp when the task was last updated

## User Entity (Referenced from Auth System)
- **id**: UUID (Primary Key) - Unique identifier for the user
- **email**: String (unique, required) - User's email address
- **created_at**: DateTime - Timestamp when the user account was created
- **updated_at**: DateTime - Timestamp when the user account was last updated

## Relationships
- User has many Tasks (one-to-many relationship)
- Task belongs to one User (many-to-one relationship)

## Validation Rules
- Task title must be between 1 and 255 characters
- Task title is required
- User ID must reference an existing user
- Due date must be in the future (if provided)
- Completed status can only be updated by the task owner

## Indexes
- Index on user_id for efficient filtering of tasks by user
- Index on created_at for chronological ordering
- Composite index on (user_id, created_at) for efficient user task retrieval with ordering

## Constraints
- Foreign key constraint on user_id to ensure referential integrity
- Check constraint to ensure due_date is not in the past (optional depending on business rules)
---
name: backend-skill
description: Reference for backend skills including REST API route creation, request/response validation, and database interaction using FastAPI and SQLModel.
---

# Backend Skills

## Core Skills
- Designing and generating REST API routes
- Handling request validation using Pydantic models
- Structuring responses consistently in JSON
- Connecting FastAPI routes to Neon PostgreSQL via SQLModel
- Performing CRUD operations safely
- Filtering data by authenticated user_id
- Implementing authentication & authorization checks
- Error handling using HTTPException (401, 403, 404, 500)

## Best Practices
- Keep route handlers thin; move business logic to services
- Always validate incoming request data
- Never trust client-provided user_id without JWT verification
- Use environment variables for secrets and DB connection strings
- Optimize queries for performance and scalability

## Skill Application Examples
```text
Feature: Task CRUD
Skills:
- Generate GET / POST / PUT / DELETE / PATCH routes
- Validate request body using Pydantic
- Return structured JSON responses
- Connect to SQLModel session for DB queries
- Filter tasks by authenticated user_id
- Handle auth and error responses properly

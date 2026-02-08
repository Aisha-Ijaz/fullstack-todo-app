---
name: database-skill
description: Reference for database skills including schema design, table creation, migrations, and Neon Serverless PostgreSQL operations.
---

# Database Skills

## Core Skills
- Designing database schema (tables, fields, relationships)
- Creating tables using SQLModel or raw SQL
- Writing and applying migrations for schema changes
- Defining primary keys, foreign keys, and indexes
- Enforcing data constraints and integrity
- Managing Neon Serverless PostgreSQL connections
- Optimizing queries for performance

## Best Practices
- Always filter data by authenticated `user_id` for multi-user apps
- Use indexes on frequently queried fields
- Keep schema normalized to reduce redundancy
- Separate database logic from API/business logic
- Avoid hard-coded credentials; use environment variables

## Skill Application Examples
```text
Feature: Tasks Table
Skills:
- Create `tasks` table with user_id foreign key
- Define fields: id, user_id, title, description, completed, timestamps
- Implement migrations to add new columns safely
- Index `user_id` for filtering tasks
- Ensure user data isolation

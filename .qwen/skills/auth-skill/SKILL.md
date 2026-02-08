---
name: auth-skill
description: Reference for authentication skills including JWT, password hashing, Better Auth, and secure login/signup implementation.
---

# Authentication Skills

## Core Skills
- User signup and signin flows
- Password hashing (bcrypt / argon2)
- JWT token issuance and verification
- Session management and token expiry
- Better Auth integration (Next.js frontend)
- Authorization checks on backend (FastAPI)

## Best Practices
- Never store plain-text passwords
- Protect API endpoints with JWT
- Filter data by authenticated `user_id`
- Keep auth logic separate from business logic
- Use environment variables for secrets (`BETTER_AUTH_SECRET`)

## Skill Application Examples
```text
Feature: Authentication
Skills:
- Next.js Better Auth setup
- JWT-based API protection
- FastAPI JWT verification middleware
- Secure password storage
- User session management

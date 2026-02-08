# Data Model: Authentication & Authorization

## User Entity
- **id**: String (UUID) - Unique identifier for the user
- **email**: String - User's email address (unique, validated format)
- **password_hash**: String - Hashed password using bcrypt or similar
- **created_at**: DateTime - Timestamp when the user account was created
- **updated_at**: DateTime - Timestamp when the user account was last updated
- **is_active**: Boolean - Whether the user account is active
- **email_verified**: Boolean - Whether the user's email has been verified

## JWT Token
- **token**: String - The JWT token string
- **expires_at**: DateTime - Expiration timestamp for the token
- **user_id**: String (UUID) - Reference to the associated user
- **issued_at**: DateTime - When the token was issued
- **token_type**: String - Type of token (e.g., "access", "refresh")

## Relationships
- User has many JWT Tokens (one-to-many relationship)

## Validation Rules
- Email must follow standard email format
- Password must meet minimum strength requirements (at least 8 characters, including uppercase, lowercase, number, and special character)
- Email must be unique across all users
- User must be active to authenticate
- JWT tokens must be validated against expiration time

## State Transitions
- User registration: inactive → active (after email verification)
- User authentication: requires valid credentials and active status
- JWT token lifecycle: issued → valid → expired/invalidated
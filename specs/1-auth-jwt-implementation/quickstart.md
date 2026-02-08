# Quickstart Guide: Authentication & Authorization

## Setting Up Authentication

### Backend (FastAPI)

1. Install required dependencies:
   ```bash
   pip install python-jose[cryptography] passlib[bcrypt] python-multipart
   ```

2. Configure JWT settings in your app:
   ```python
   from datetime import datetime, timedelta
   from typing import Optional
   import os
   from dotenv import load_dotenv
   
   load_dotenv()
   
   SECRET_KEY = os.getenv("SECRET_KEY")
   ALGORITHM = "HS256"
   ACCESS_TOKEN_EXPIRE_MINUTES = 30
   ```

3. Create JWT utility functions:
   ```python
   from jose import JWTError, jwt
   from passlib.context import CryptContext
   
   pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
   
   def verify_password(plain_password, hashed_password):
       return pwd_context.verify(plain_password, hashed_password)
   
   def get_password_hash(password):
       return pwd_context.hash(password)
   
   def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
       to_encode = data.copy()
       if expires_delta:
           expire = datetime.utcnow() + expires_delta
       else:
           expire = datetime.utcnow() + timedelta(minutes=15)
       to_encode.update({"exp": expire})
       encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
       return encoded_jwt
   ```

4. Create JWT verification middleware:
   ```python
   from fastapi import HTTPException, Depends
   from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
   
   security = HTTPBearer()
   
   async def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
       token = credentials.credentials
       try:
           payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
           user_id: str = payload.get("sub")
           if user_id is None:
               raise HTTPException(status_code=401, detail="Could not validate credentials")
           return user_id
       except JWTError:
           raise HTTPException(status_code=401, detail="Could not validate credentials")
   ```

### Frontend (Next.js with Better Auth)

1. Install Better Auth:
   ```bash
   npm install better-auth
   ```

2. Set up the auth client in your Next.js app:
   ```javascript
   // lib/auth.js
   import { initClient } from "better-auth/client";
   
   export const authClient = initClient("http://localhost:8000", {
     headers: {
       "Content-Type": "application/json",
     },
   });
   ```

3. Configure the auth API route:
   ```javascript
   // pages/api/auth/[...auth].js (or app/api/auth/[...auth]/route.js for App Router)
   import { initServer } from "better-auth/server";
   import { nextJsx } from "better-auth/next-jsx";
   
   const auth = initServer({
     secret: process.env.AUTH_SECRET,
     database: {
       provider: "postgresql",
       url: process.env.DATABASE_URL,
     },
   });
   
   export default nextJsx(auth);
   ```

## Using Authentication in Components

### Protecting Routes

For protected routes, check authentication status:

```javascript
// components/ProtectedRoute.js
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { authClient } from '../lib/auth';

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  
  useEffect(() => {
    const checkAuth = async () => {
      const session = await authClient.getSession();
      if (!session) {
        router.push('/login');
      }
    };
    
    checkAuth();
  }, []);
  
  return children;
}
```

### Making Authenticated API Calls

```javascript
// utils/api.js
import { authClient } from '../lib/auth';

export async function authenticatedFetch(url, options = {}) {
  const session = await authClient.getSession();
  
  if (!session) {
    throw new Error('Not authenticated');
  }
  
  const token = session.token; // Assuming Better Auth provides a token
  
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
    },
  });
}
```

## Error Handling

Handle authentication errors appropriately:

```javascript
// pages/api/protected-endpoint.js
import { verify_token } from '../../middleware/auth'; // Import your JWT verification function

export default async function handler(req, res) {
  try {
    // Verify the token
    const userId = await verify_token(req);
    
    // Process the request for the authenticated user
    // ...
    
    res.status(200).json({ message: 'Success' });
  } catch (error) {
    if (error.status === 401) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    return res.status(500).json({ error: 'Internal server error' });
  }
}
```
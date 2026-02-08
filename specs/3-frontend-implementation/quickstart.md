# Quickstart Guide: Frontend Implementation

## Setting Up the Frontend

### 1. Project Structure

First, create the frontend directory structure:

```bash
frontend/
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── jsconfig.json
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout with global styles
│   │   ├── page.js            # Home page
│   │   ├── login/
│   │   │   ├── page.js        # Login page
│   │   │   └── page.client.js # Client component for login form
│   │   ├── register/
│   │   │   ├── page.js        # Registration page
│   │   │   └── page.client.js # Client component for registration form
│   │   └── dashboard/
│   │       ├── layout.js      # Dashboard layout with navigation
│   │       ├── page.js        # Dashboard home page
│   │       └── tasks/
│   │           ├── page.js    # Tasks list page
│   │           └── [id]/
│   │               └── page.js # Individual task page
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.jsx
│   │   │   ├── input.jsx
│   │   │   ├── card.jsx
│   │   │   └── modal.jsx
│   │   ├── auth/
│   │   │   ├── login-form.jsx
│   │   │   ├── register-form.jsx
│   │   │   └── protected-route.jsx
│   │   ├── tasks/
│   │   │   ├── task-list.jsx
│   │   │   ├── task-item.jsx
│   │   │   ├── task-form.jsx
│   │   │   └── task-filters.jsx
│   │   └── layout/
│   │       ├── header.jsx
│   │       ├── sidebar.jsx
│   │       └── auth-layout.jsx
│   ├── lib/
│   │   ├── auth.js            # Authentication helpers
│   │   ├── api.js             # API client
│   │   └── utils.js           # General utilities
│   ├── hooks/
│   │   └── useAuth.js         # Authentication hook
│   └── styles/
│       └── globals.css        # Tailwind and custom styles
└── public/
    └── favicon.ico
```

### 2. Install Dependencies

```bash
npm install next react react-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install better-auth
npm install @heroicons/react  # For UI icons
```

### 3. Configure Next.js and Tailwind

Configure Tailwind CSS in `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 4. Create API Client

Create the API client in `frontend/src/lib/api.js`:

```javascript
// API client for secure communication with backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Helper method to get auth headers
  getAuthHeaders = () => {
    const token = localStorage.getItem('authToken'); // Or however the token is stored
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  };

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        ...this.getAuthHeaders(),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      // Handle different response statuses
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
      }
      
      // For non-JSON responses (like DELETE), return success status
      if (response.status === 204) {
        return { success: true };
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication methods
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  // Task methods
  async getTasks() {
    return this.request('/tasks');
  }

  async createTask(taskData) {
    return this.request('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async updateTask(id, taskData) {
    return this.request(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  async deleteTask(id) {
    return this.request(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }
}

export default new ApiClient();
```

### 5. Create Authentication Hook

Create the authentication hook in `frontend/src/hooks/useAuth.js`:

```javascript
import { useState, useEffect, createContext, useContext } from 'react';
import apiClient from '@/lib/api';

// Create Auth Context
const AuthContext = createContext();

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in on initial load
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      // Verify token and get user info
      verifyTokenAndSetUser();
    } else {
      setIsLoading(false);
    }
  }, []);

  const verifyTokenAndSetUser = async () => {
    try {
      // This would typically be an endpoint that verifies the token and returns user info
      // For now, we'll just assume the token is valid and try to fetch user data
      setIsLoading(true);
      // const userData = await apiClient.getCurrentUser();
      // setUser(userData);
    } catch (err) {
      console.error('Token verification failed:', err);
      localStorage.removeItem('authToken');
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      setError(null);
      const response = await apiClient.login(credentials);
      
      // Save token to localStorage (in a real app, consider more secure storage)
      localStorage.setItem('authToken', response.accessToken);
      
      // Set user data
      setUser(response.user);
      
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      const response = await apiClient.register(userData);
      
      // Save token to localStorage
      localStorage.setItem('authToken', response.accessToken);
      
      // Set user data
      setUser(response.user);
      
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const logout = async () => {
    try {
      await apiClient.logout();
    } catch (err) {
      console.error('Logout error:', err);
      // Even if backend logout fails, clear local state
    } finally {
      localStorage.removeItem('authToken');
      setUser(null);
    }
  };

  const value = {
    user,
    isLoading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

### 6. Create Root Layout

Create the root layout in `frontend/src/app/layout.js`:

```javascript
import { AuthProvider } from '@/hooks/useAuth';
import '@/styles/globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Todo App',
  description: 'Secure todo application with authentication',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <div className="min-h-screen bg-gray-50">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
```

### 7. Create Protected Route Component

Create the protected route component in `frontend/src/components/auth/protected-route.jsx`:

```javascript
'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '@/components/ui/loading-spinner';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // The redirect happens in useEffect
  }

  return children;
}
```

### 8. Running the Application

To run the frontend:

```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:3000`.
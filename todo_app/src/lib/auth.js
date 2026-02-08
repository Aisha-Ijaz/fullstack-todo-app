// src/lib/auth.js
// Custom authentication functions to work with our FastAPI backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

// Sign in function
export const signIn = async (type, credentials) => {
  if (type !== 'credentials') {
    throw new Error('Only credentials login is supported');
  }

  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      username: credentials.email,
      password: credentials.password,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || 'Login failed');
  }

  const data = await response.json();
  
  // Store the token in localStorage
  if (data.access_token) {
    localStorage.setItem('authToken', data.access_token);
  }
  
  // Return consistent format with registration function
  return { user: data.user, access_token: data.access_token, token_type: data.token_type };
};

// Sign up function
export const signUp = async (type, userData) => {
  if (type !== 'credentials') {
    throw new Error('Only credentials registration is supported');
  }

  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: userData.email,
      password: userData.password,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || 'Registration failed');
  }

  const result = await response.json();
  
  // Return consistent format with login function
  return { user: result };
};

// Sign out function
export const signOut = async () => {
  // Remove the token from localStorage
  localStorage.removeItem('authToken');

  // Call the backend logout endpoint (optional since JWTs are stateless)
  try {
    const token = localStorage.getItem('authToken');
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
      },
    });
  } catch (error) {
    console.warn('Logout request failed:', error);
  }
};

// Get session function
export const getSession = async () => {
  const token = localStorage.getItem('authToken');
  if (!token) {
    return null;
  }

  // Verify token by making a request to a protected endpoint
  try {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    });

    if (response.ok) {
      const user = await response.json();
      return { session: { token }, user };
    } else {
      // Token is invalid, remove it
      localStorage.removeItem('authToken');
      return null;
    }
  } catch (error) {
    console.error('Error getting session:', error);
    localStorage.removeItem('authToken');
    return null;
  }
};

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};
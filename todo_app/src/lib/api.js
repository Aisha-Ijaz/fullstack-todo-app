// frontend/src/lib/api.js
// API client for secure communication with backend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Helper method to get auth headers
  getAuthHeaders = async () => {
    // Ensure we're in the browser environment
    if (typeof window === 'undefined') {
      return {
        'Content-Type': 'application/json',
      };
    }
    
    // Safely get the token from localStorage
    let token;
    try {
      token = localStorage.getItem('authToken');
    } catch (error) {
      console.error('Error accessing localStorage:', error);
      token = null;
    }
    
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
        ...await this.getAuthHeaders(),
        ...options.headers,
      },
      credentials: 'include', // Important: include cookies in requests
      ...options,
    };

    try {
      const response = await fetch(url, config);

      // Handle different response statuses
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        // Handle case where detail is an object rather than a string
        const errorMessage = typeof errorData.detail === 'string' 
          ? errorData.detail 
          : (errorData.detail?.message || `HTTP error! Status: ${response.status}`);
        throw new Error(errorMessage);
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
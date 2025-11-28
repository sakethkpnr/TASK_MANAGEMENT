const API_BASE_URL = 'http://localhost:8081/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'An error occurred');
  }
  return response.json();
};

// User API calls
export const userAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  getUser: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    return handleResponse(response);
  },
};

// Task API calls
export const taskAPI = {
  getAll: async (userId, filter = null) => {
    let url = `${API_BASE_URL}/tasks?userId=${userId}`;
    if (filter && filter !== 'all') {
      url += `&filter=${filter}`;
    }
    const response = await fetch(url);
    return handleResponse(response);
  },

  getById: async (taskId, userId) => {
    const response = await fetch(`${API_BASE_URL}/tasks/${taskId}?userId=${userId}`);
    return handleResponse(response);
  },

  create: async (taskData, userId) => {
    const response = await fetch(`${API_BASE_URL}/tasks?userId=${userId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    return handleResponse(response);
  },

  update: async (taskId, taskData, userId) => {
    const response = await fetch(`${API_BASE_URL}/tasks/${taskId}?userId=${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    return handleResponse(response);
  },

  delete: async (taskId, userId) => {
    const response = await fetch(`${API_BASE_URL}/tasks/${taskId}?userId=${userId}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },

  toggleComplete: async (taskId, userId) => {
    const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/toggle-complete?userId=${userId}`, {
      method: 'PATCH',
    });
    return handleResponse(response);
  },

  deleteCompleted: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/tasks/completed?userId=${userId}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },
};


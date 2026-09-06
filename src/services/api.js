// API Service - Backend bilan aloqa
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Helper function
const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Xatolik yuz berdi');
  }
  return data;
};

// Get token from localStorage
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Auth API
export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  login: async (credentials) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  getCurrentUser: async () => {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Booking API
export const bookingAPI = {
  createBooking: async (bookingData) => {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(bookingData),
    });
    return handleResponse(response);
  },

  getMyBookings: async () => {
    const response = await fetch(`${API_URL}/bookings/my-bookings`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getBookingById: async (id) => {
    const response = await fetch(`${API_URL}/bookings/${id}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  cancelBooking: async (id) => {
    const response = await fetch(`${API_URL}/bookings/${id}/cancel`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

// Rooms API
export const roomsAPI = {
  getAllRooms: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_URL}/rooms?${params}`);
    return handleResponse(response);
  },

  getRoomById: async (id) => {
    const response = await fetch(`${API_URL}/rooms/${id}`);
    return handleResponse(response);
  },
};

// Admin API
export const adminAPI = {
  getAllBookings: async (params = {}) => {
    const query = new URLSearchParams(params);
    const response = await fetch(`${API_URL}/admin/bookings?${query}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  updateBookingStatus: async (id, status) => {
    const response = await fetch(`${API_URL}/admin/bookings/${id}`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(status),
    });
    return handleResponse(response);
  },

  createRoom: async (formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/admin/rooms`, {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData, // FormData for file upload
    });
    return handleResponse(response);
  },

  updateRoom: async (id, formData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/admin/rooms/${id}`, {
      method: 'PUT',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    });
    return handleResponse(response);
  },

  deleteRoom: async (id) => {
    const response = await fetch(`${API_URL}/admin/rooms/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getStats: async () => {
    const response = await fetch(`${API_URL}/admin/stats`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};

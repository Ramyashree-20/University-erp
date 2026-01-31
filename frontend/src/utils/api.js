import axios from 'axios';

// Base API URL - change this for production
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor - Add JWT token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - Handle token refresh and errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // If error is 401 and we haven't tried to refresh yet
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refreshToken');

                if (refreshToken) {
                    // Try to refresh the token
                    const response = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
                        refresh: refreshToken,
                    });

                    const { access } = response.data;
                    localStorage.setItem('accessToken', access);

                    // Retry the original request with new token
                    originalRequest.headers.Authorization = `Bearer ${access}`;
                    return api(originalRequest);
                }
            } catch (refreshError) {
                // Refresh failed - clear tokens and redirect to login
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('user');
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

// API service functions
export const authAPI = {
    login: (email, password) => api.post('/auth/login/', { email, password }),
    logout: (refresh) => api.post('/auth/logout/', { refresh }),
    getCurrentUser: () => api.get('/auth/me/'),
};

export const userAPI = {
    getUsers: (params) => api.get('/users/users/', { params }),
    getUser: (id) => api.get(`/users/users/${id}/`),
    createUser: (data) => api.post('/users/users/', data),
    updateUser: (id, data) => api.put(`/users/users/${id}/`, data),
    deleteUser: (id) => api.delete(`/users/users/${id}/`),
    approveUser: (id) => api.post(`/users/users/${id}/approve/`),
    deactivateUser: (id) => api.post(`/users/users/${id}/deactivate/`),
};

export const roleAPI = {
    getRoles: () => api.get('/users/roles/'),
};

export const studentAPI = {
    getStudents: (params) => api.get('/users/students/', { params }),
    getStudent: (id) => api.get(`/users/students/${id}/`),
    createStudent: (data) => api.post('/users/students/', data),
    updateStudent: (id, data) => api.put(`/users/students/${id}/`, data),
    deleteStudent: (id) => api.delete(`/users/students/${id}/`),
};

// TODO: Add more API functions for admission, faculty, finance modules

export default api;

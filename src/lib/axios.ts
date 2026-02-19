import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for Auth Token
api.interceptors.request.use(
    (config) => {
        // Logic to get token from storage (e.g., Zustand or Cookies)
        const token = typeof window !== 'undefined' ? localStorage.getItem('auth-token') : null;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for global error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle global errors like 401 Unauthorized
        if (error.response?.status === 401) {
            // Clear local storage and redirect to login if necessary
            if (typeof window !== 'undefined') {
                localStorage.removeItem('auth-token');
                // window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;

// API Service Layer

import axios from 'axios';
import { API_ENDPOINTS } from '../constants';

// Create axios instance with base configuration
const apiClient = axios.create({
    baseURL: API_ENDPOINTS.BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized - redirect to login
            localStorage.removeItem('authToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth Services
export const authService = {
    login: async (credentials) => {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
        return response.data;
    },
    
    register: async (userData) => {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, userData);
        return response.data;
    },
    
    forgotPassword: async (email) => {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
        return response.data;
    },
    
    resetPassword: async (token, password) => {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, { token, password });
        return response.data;
    },
    
    logout: async () => {
        localStorage.removeItem('authToken');
        // Optional: call logout endpoint if it exists
    }
};

// User Services
export const userService = {
    createUser: async (userData) => {
        const response = await apiClient.post(API_ENDPOINTS.USER, userData);
        return response.data;
    },
    
    getUserProfile: async () => {
        const response = await apiClient.get(`${API_ENDPOINTS.USER}/profile`);
        return response.data;
    },
    
    updateUserProfile: async (userData) => {
        const response = await apiClient.put(`${API_ENDPOINTS.USER}/profile`, userData);
        return response.data;
    },
    
    deleteUser: async (userId) => {
        const response = await apiClient.delete(`${API_ENDPOINTS.USER}/${userId}`);
        return response.data;
    }
};

// Service Provider Services
export const serviceProviderService = {
    register: async (providerData) => {
        const response = await apiClient.post(`${API_ENDPOINTS.USER}/service-provider`, providerData);
        return response.data;
    },
    
    getProviders: async (filters = {}) => {
        const response = await apiClient.get(`${API_ENDPOINTS.USER}/service-providers`, { params: filters });
        return response.data;
    },
    
    getProviderById: async (providerId) => {
        const response = await apiClient.get(`${API_ENDPOINTS.USER}/service-providers/${providerId}`);
        return response.data;
    },
    
    updateProvider: async (providerId, data) => {
        const response = await apiClient.put(`${API_ENDPOINTS.USER}/service-providers/${providerId}`, data);
        return response.data;
    }
};

// Services Services
export const servicesService = {
    getAllServices: async (filters = {}) => {
        const response = await apiClient.get(API_ENDPOINTS.SERVICES.LIST, { params: filters });
        return response.data;
    },
    
    getServiceById: async (serviceId) => {
        const response = await apiClient.get(API_ENDPOINTS.SERVICES.DETAILS.replace(':id', serviceId));
        return response.data;
    },
    
    bookService: async (bookingData) => {
        const response = await apiClient.post('/bookings', bookingData);
        return response.data;
    },
    
    getBookings: async (userId) => {
        const response = await apiClient.get(`/bookings/user/${userId}`);
        return response.data;
    }
};

// File Upload Service
export const uploadService = {
    uploadFile: async (file, type = 'general') => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', type);
        
        const response = await apiClient.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
    
    uploadMultipleFiles: async (files, type = 'general') => {
        const formData = new FormData();
        files.forEach((file, index) => {
            formData.append(`files[${index}]`, file);
        });
        formData.append('type', type);
        
        const response = await apiClient.post('/upload/multiple', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
};

// Analytics Services
export const analyticsService = {
    // Get visitor count from Google Analytics
    getGAVisitorCount: async () => {
        try {
            const response = await apiClient.get('/analytics/ga-visitor-count');
            return response.data;
        } catch (error) {
            console.error('Error fetching GA visitor count:', error);
            throw error;
        }
    },

    // Track visitor event (sends to Google Analytics)
    trackVisitor: async (visitorData) => {
        try {
            const response = await apiClient.post('/analytics/track-visitor', visitorData);
            return response.data;
        } catch (error) {
            console.error('Error tracking visitor:', error);
            throw error;
        }
    },

    // Get analytics data from Google Analytics (for dashboard)
    getAnalyticsData: async (dateRange) => {
        try {
            const response = await apiClient.get('/analytics/data', { params: dateRange });
            return response.data;
        } catch (error) {
            console.error('Error fetching analytics data:', error);
            throw error;
        }
    }
};

// Generic API helper
export const apiHelper = {
    get: (url, params = {}) => apiClient.get(url, { params }),
    post: (url, data) => apiClient.post(url, data),
    put: (url, data) => apiClient.put(url, data),
    delete: (url) => apiClient.delete(url),
    patch: (url, data) => apiClient.patch(url, data),
};

export default apiClient;
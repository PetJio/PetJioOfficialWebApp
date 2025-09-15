// PetGeo API service for Pet Parent registration
import axios from 'axios';

const PETGEO_API_BASE = 'https://admin.petgeo.in/api';

// Create dedicated axios instance for PetGeo API
const petgeoClient = axios.create({
    baseURL: PETGEO_API_BASE,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'en-US,en;q=0.9,bn;q=0.8',
        'Origin': 'https://petjio.in',
        'Referer': 'https://petjio.in/',
    },
});

// Pet Parent registration service
export const petgeoService = {
    // Register Pet Parent
    registerPetParent: async (userData) => {
        try {
            const response = await petgeoClient.post('/user', userData);
            return response.data;
        } catch (error) {
            console.error('Pet Parent registration error:', error);
            if (error.response) {
                throw new Error(error.response.data?.message || 'Registration failed');
            } else if (error.request) {
                throw new Error('Network error. Please check your internet connection.');
            } else {
                throw new Error('An unexpected error occurred');
            }
        }
    },

    // Get user profile (if needed)
    getUserProfile: async (userId) => {
        try {
            const response = await petgeoClient.get(`/user/${userId}`);
            return response.data;
        } catch (error) {
            console.error('Get user profile error:', error);
            throw error;
        }
    },

    // Update user profile (if needed)
    updateUserProfile: async (userId, userData) => {
        try {
            const response = await petgeoClient.put(`/user/${userId}`, userData);
            return response.data;
        } catch (error) {
            console.error('Update user profile error:', error);
            throw error;
        }
    },
};

export default petgeoService;
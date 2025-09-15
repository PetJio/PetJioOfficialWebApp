// Common Types and Interfaces

// User Types
export const UserRole = {
    USER: 'user',
    SERVICE_PROVIDER: 'service_provider',
    ADMIN: 'admin',
    VENDOR: 'vendor',
};

// Service Provider Roles
export const ServiceProviderRoles = {
    VETERINARY: 'veterinary',
    GROOMING: 'grooming',
    TRAINING: 'training',
    BOARDING: 'boarding',
    WALKING: 'walking',
    SITTING: 'sitting',
    TRANSPORTATION: 'transportation',
    PARAVET: 'paravet',
    PETMART: 'petmart',
    BREEDER: 'breeder',
    NGO: 'ngo',
    DELIVERY_PARTNER: 'deliveryPartner',
    PET_STORE: 'petStore',
    PET_DIAGNOSTIC: 'petDiagnostic',
};

// Pet Types
export const PetTypes = {
    DOG: 'dog',
    CAT: 'cat',
    BIRD: 'bird',
    FISH: 'fish',
    RABBIT: 'rabbit',
    OTHER: 'other',
};

// Modal State Interface
export const createModalState = () => ({
    isOpen: false,
    data: null,
    loading: false,
    error: null,
});

// Form State Interface
export const createFormState = () => ({
    values: {},
    errors: {},
    touched: {},
    isValid: false,
    isSubmitting: false,
});

// API Response Interface
export const createApiResponse = (data = null, error = null, loading = false) => ({
    data,
    error,
    loading,
    success: !error && !loading,
});

// Location Interface
export const createLocationState = () => ({
    lat: null,
    lng: null,
    address: '',
    city: '',
    state: '',
    pinCode: '',
    exactLocationAddress: '',
});

// User Profile Interface
export const createUserProfile = () => ({
    id: null,
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    avatar: '',
    role: UserRole.USER,
    isVerified: false,
    location: createLocationState(),
    preferences: {},
});

// Service Interface
export const createService = () => ({
    id: null,
    name: '',
    description: '',
    type: '',
    price: 0,
    duration: 0,
    rating: 0,
    reviews: [],
    isActive: true,
    providerId: null,
    images: [],
    availability: {},
});

// Booking Interface
export const createBooking = () => ({
    id: null,
    userId: null,
    serviceId: null,
    providerId: null,
    status: 'pending',
    scheduledDate: null,
    scheduledTime: null,
    totalAmount: 0,
    paymentStatus: 'pending',
    notes: '',
    createdAt: null,
    updatedAt: null,
});

// Validation Error Interface
export const createValidationError = (field, message) => ({
    field,
    message,
    timestamp: new Date().toISOString(),
});

// Toast Notification Interface
export const createToastNotification = (type = 'info', message = '', duration = 3000) => ({
    id: Date.now(),
    type, // 'success', 'error', 'warning', 'info'
    message,
    duration,
    timestamp: new Date().toISOString(),
});
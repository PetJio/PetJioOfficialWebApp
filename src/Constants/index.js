// API Constants
export const API_ENDPOINTS = {
    BASE_URL: 'https://admin.petgeo.in/api',
    USER: '/user',
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        FORGOT_PASSWORD: '/auth/forgot-password',
        RESET_PASSWORD: '/auth/reset-password',
    },
    SERVICES: {
        LIST: '/services',
        DETAILS: '/services/:id',
    }
};

// UI Constants
export const BREAKPOINTS = {
    XS: 320,
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
    '2XL': 1536,
};

export const SLIDER_SETTINGS = {
    TESTIMONIALS: {
        dots: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
    },
    SERVICE_LIST: {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    },
};

// Form Validation Rules
export const VALIDATION_RULES = {
    EMAIL: {
        required: 'Email is required',
        pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email address'
        }
    },
    MOBILE: {
        required: 'Mobile number is required',
        pattern: {
            value: /^[0-9]{10}$/,
            message: 'Mobile number must be 10 digits'
        }
    },
    PASSWORD: {
        required: 'Password is required',
        minLength: {
            value: 8,
            message: 'Password must be at least 8 characters'
        }
    },
    NAME: {
        required: 'Name is required',
        minLength: {
            value: 2,
            message: 'Name must be at least 2 characters'
        }
    }
};

// Status Constants
export const STATUS = {
    IDLE: 'idle',
    LOADING: 'loading',
    SUCCEEDED: 'succeeded',
    FAILED: 'failed',
};

// Filter Types
export const FILTER_TYPES = {
    POPULAR: 'popular',
    TRENDING: 'popular',
    EDITORS_CHOICE: 'ed-choise',
    RECENT_HITS: 'recent-hit',
};

// Service Types
export const SERVICE_TYPES = {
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

// Modal Types
export const MODAL_TYPES = {
    LOGIN: 'login',
    REGISTER: 'register',
    SERVICE_PROVIDER: 'serviceProvider',
    PET_DETAILS: 'petDetails',
    SUCCESS: 'success',
    PAYMENT: 'payment',
    ADDRESS: 'address',
};

// Animation Delays
export const ANIMATION_DELAYS = {
    FAST: 300,
    NORMAL: 500,
    SLOW: 1000,
};

// Z-Index Layers
export const Z_INDEX = {
    DROPDOWN: 1000,
    STICKY: 1020,
    FIXED: 1030,
    MODAL_BACKDROP: 1040,
    MODAL: 1050,
    POPOVER: 1060,
    TOOLTIP: 1070,
};

// Route Constants
export const ROUTES = {
    HOME: '/',
    ABOUT_US: '/about-us',
    SERVICES: '/services',
    GALLERY: '/gallery',
    FAQ: '/faq',
    PRIVACY_POLICY: '/privacy-policy',
    REGISTER_SERVICE_PROVIDER: '/register-service-provider',
    
    // Service Routes
    SERVICE_VETERINARY: '/service-veterinary',
    SERVICE_TRAINING: '/service-training',
    SERVICE_GROOMING: '/service-grooming',
    SERVICE_WALKING: '/service-walking',
    SERVICE_SITTING: '/service-sitting',
    SERVICE_BOARDING: '/service-boarding',
    SERVICE_PARAVET: '/service-paravet',
    SERVICE_TRANSPORTATION: '/service-transportation',
    SERVICE_PETMART: '/service-petmart',
    SERVICE_PETBREEDER: '/service-petbreeder',
    
    // Blog Routes
    DOGS: '/dogs',
    CATS: '/cats',
    BIRDS: '/birds',
};

// Navigation Menu Items
export const MAIN_NAVIGATION = [
    { label: 'Home', path: ROUTES.HOME, active: true },
    { label: 'About Us', path: ROUTES.ABOUT_US },
    { label: 'Services', path: ROUTES.SERVICES },
    { label: 'Gallery', path: ROUTES.GALLERY },
];

export const SERVICE_NAVIGATION = [
    { label: 'Veterinary', path: ROUTES.SERVICE_VETERINARY, icon: 'veterinary' },
    { label: 'Training', path: ROUTES.SERVICE_TRAINING, icon: 'training' },
    { label: 'Grooming', path: ROUTES.SERVICE_GROOMING, icon: 'grooming' },
    { label: 'Walking', path: ROUTES.SERVICE_WALKING, icon: 'walking' },
    { label: 'Sitting', path: ROUTES.SERVICE_SITTING, icon: 'sitting' },
    { label: 'Boarding', path: ROUTES.SERVICE_BOARDING, icon: 'boarding' },
    { label: 'ParaVet', path: ROUTES.SERVICE_PARAVET, icon: 'paravet' },
    { label: 'Transportation', path: ROUTES.SERVICE_TRANSPORTATION, icon: 'transportation' },
    { label: 'PetMart', path: ROUTES.SERVICE_PETMART, icon: 'petmart' },
    { label: 'Pet Breeder', path: ROUTES.SERVICE_PETBREEDER, icon: 'breeder' },
];

// Export location constants
export * from './location';
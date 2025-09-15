// Route Constants
export const ROUTES = {
    HOME: '/',
    ABOUT_US: '/about-us',
    SERVICES: '/services',
    GALLERY: '/gallery',
    FAQ: '/faq',
    PRIVACY_POLICY: '/privacy-policy',
    REGISTER_SERVICE_PROVIDER: '/register-service-provider',
    
    // Auth Routes
    LOGIN: '/login',
    SIGNUP: '/signup',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password/:token',
    
    // Profile Routes
    PROFILE: '/profile',
    ACCOUNT_SETTINGS: '/account-settings',
    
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

// Route Labels for Navigation
export const ROUTE_LABELS = {
    [ROUTES.HOME]: 'Home',
    [ROUTES.ABOUT_US]: 'About Us',
    [ROUTES.SERVICES]: 'Services',
    [ROUTES.GALLERY]: 'Gallery',
    [ROUTES.FAQ]: 'FAQ',
    [ROUTES.PRIVACY_POLICY]: 'Privacy Policy',
    [ROUTES.REGISTER_SERVICE_PROVIDER]: 'Register as Service Provider',
    [ROUTES.LOGIN]: 'Login',
    [ROUTES.SIGNUP]: 'Sign Up',
    [ROUTES.PROFILE]: 'Profile',
};

// Navigation Menu Items
export const MAIN_NAVIGATION = [
    { path: ROUTES.HOME, label: 'Home' },
    { path: ROUTES.ABOUT_US, label: 'About Us' },
    { path: ROUTES.SERVICES, label: 'Services' },
    { path: ROUTES.GALLERY, label: 'Gallery' },
    { path: ROUTES.FAQ, label: 'FAQ' },
];

// Service Navigation Items
export const SERVICE_NAVIGATION = [
    { path: ROUTES.SERVICE_VETERINARY, label: 'Veterinary', icon: 'VetIcon' },
    { path: ROUTES.SERVICE_GROOMING, label: 'Grooming', icon: 'GroomingIcon' },
    { path: ROUTES.SERVICE_TRAINING, label: 'Training', icon: 'TrainingIcon' },
    { path: ROUTES.SERVICE_BOARDING, label: 'Boarding', icon: 'BoardingIcon' },
    { path: ROUTES.SERVICE_WALKING, label: 'Walking', icon: 'WalkingIcon' },
    { path: ROUTES.SERVICE_SITTING, label: 'Sitting', icon: 'SittingIcon' },
    { path: ROUTES.SERVICE_TRANSPORTATION, label: 'Transportation', icon: 'TransportationIcon' },
    { path: ROUTES.SERVICE_PARAVET, label: 'Para-Veterinary', icon: 'ParaVetIcon' },
    { path: ROUTES.SERVICE_PETMART, label: 'Pet Mart', icon: 'PetmartIcon' },
    { path: ROUTES.SERVICE_PETBREEDER, label: 'Pet Breeder', icon: 'BreederIcon' },
];

// Blog Navigation Items
export const BLOG_NAVIGATION = [
    { path: ROUTES.DOGS, label: 'Dogs', icon: 'DogIcon' },
    { path: ROUTES.CATS, label: 'Cats', icon: 'CatIcon' },
    { path: ROUTES.BIRDS, label: 'Birds', icon: 'BirdIcon' },
];
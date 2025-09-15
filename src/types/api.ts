// API Types and Interfaces

export interface ApiResponse<T = any> {
    data: T;
    statusCode: number;
    message: string;
    success: boolean;
    error?: {
        detail: string;
        code: string;
    };
}

export interface PaginatedResponse<T = any> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    avatar?: string;
    role: 'user' | 'service_provider' | 'admin' | 'pet_warrior';
    isVerified: boolean;
    createdAt: string;
    updatedAt: string;
    location?: Location;
    preferences?: UserPreferences;
}

export interface Location {
    lat: number;
    lng: number;
    address: string;
    city: string;
    state: string;
    pinCode: string;
    exactLocationAddress?: string;
}

export interface UserPreferences {
    language: 'english' | 'hindi';
    notifications: {
        email: boolean;
        sms: boolean;
        push: boolean;
    };
    privacy: {
        showProfile: boolean;
        showLocation: boolean;
    };
}

export interface ServiceProvider extends User {
    businessName?: string;
    roles: string[];
    services: Service[];
    rating: number;
    reviewCount: number;
    isActive: boolean;
    availability: Availability;
    documents: Document[];
    bankDetails?: BankDetails;
}

export interface Service {
    id: string;
    name: string;
    description: string;
    type: ServiceType;
    category: ServiceCategory;
    price: number;
    duration: number; // in minutes
    rating: number;
    reviewCount: number;
    images: string[];
    isActive: boolean;
    providerId: string;
    provider?: ServiceProvider;
    features: string[];
    requirements: string[];
    availability: Availability;
    createdAt: string;
    updatedAt: string;
}

export type ServiceType = 
    | 'veterinary'
    | 'grooming'
    | 'training'
    | 'boarding'
    | 'walking'
    | 'sitting'
    | 'transportation'
    | 'paravet'
    | 'petmart'
    | 'breeder'
    | 'ngo'
    | 'delivery_partner'
    | 'pet_store'
    | 'pet_diagnostic';

export type ServiceCategory = 
    | 'medical'
    | 'care'
    | 'training'
    | 'boarding'
    | 'retail'
    | 'breeding'
    | 'emergency'
    | 'delivery';

export interface Availability {
    days: {
        monday: TimeSlot[];
        tuesday: TimeSlot[];
        wednesday: TimeSlot[];
        thursday: TimeSlot[];
        friday: TimeSlot[];
        saturday: TimeSlot[];
        sunday: TimeSlot[];
    };
    holidays: string[]; // ISO date strings
    temporaryUnavailable: {
        from: string;
        to: string;
        reason: string;
    }[];
}

export interface TimeSlot {
    start: string; // HH:mm format
    end: string; // HH:mm format
    isAvailable: boolean;
}

export interface Booking {
    id: string;
    userId: string;
    user: User;
    serviceId: string;
    service: Service;
    providerId: string;
    provider: ServiceProvider;
    status: BookingStatus;
    scheduledDate: string; // ISO date
    scheduledTime: string; // HH:mm
    duration: number; // minutes
    totalAmount: number;
    paymentStatus: PaymentStatus;
    paymentId?: string;
    notes?: string;
    address: Location;
    petDetails?: PetDetails;
    createdAt: string;
    updatedAt: string;
}

export type BookingStatus = 
    | 'pending'
    | 'confirmed'
    | 'in_progress'
    | 'completed'
    | 'cancelled'
    | 'refunded';

export type PaymentStatus = 
    | 'pending'
    | 'processing'
    | 'completed'
    | 'failed'
    | 'refunded';

export interface PetDetails {
    id: string;
    name: string;
    type: PetType;
    breed: string;
    age: number;
    weight: number;
    gender: 'male' | 'female';
    color: string;
    medicalHistory?: string[];
    vaccinations?: Vaccination[];
    allergies?: string[];
    specialNeeds?: string[];
    images?: string[];
    ownerId: string;
}

export type PetType = 
    | 'dog'
    | 'cat'
    | 'bird'
    | 'fish'
    | 'rabbit'
    | 'hamster'
    | 'other';

export interface Vaccination {
    name: string;
    date: string;
    nextDue?: string;
    veterinarian: string;
    certificate?: string;
}

export interface Review {
    id: string;
    userId: string;
    user: User;
    serviceId: string;
    service: Service;
    providerId: string;
    provider: ServiceProvider;
    bookingId: string;
    rating: number; // 1-5
    comment: string;
    images?: string[];
    response?: {
        comment: string;
        date: string;
    };
    isVerified: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Document {
    id: string;
    type: DocumentType;
    name: string;
    url: string;
    status: 'pending' | 'approved' | 'rejected';
    uploadedAt: string;
    verifiedAt?: string;
    rejectionReason?: string;
}

export type DocumentType = 
    | 'identity_proof'
    | 'address_proof'
    | 'license'
    | 'certificate'
    | 'insurance'
    | 'business_registration';

export interface BankDetails {
    accountNumber: string;
    ifscCode: string;
    accountHolderName: string;
    bankName: string;
    branchName: string;
}

export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
    data?: Record<string, any>;
    isRead: boolean;
    createdAt: string;
}

export type NotificationType = 
    | 'booking_confirmed'
    | 'booking_cancelled'
    | 'payment_received'
    | 'payment_failed'
    | 'service_reminder'
    | 'review_received'
    | 'document_verified'
    | 'profile_updated'
    | 'promotional'
    | 'system';

// Form Types
export interface LoginForm {
    email: string;
    password: string;
    rememberMe?: boolean;
}

export interface RegisterForm {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    password: string;
    confirmPassword: string;
    agreeToTerms: boolean;
}

export interface ServiceProviderForm extends RegisterForm {
    businessName?: string;
    roles: string[];
    location: Location;
}

export interface BookingForm {
    serviceId: string;
    date: string;
    time: string;
    duration?: number;
    notes?: string;
    petId?: string;
    address: Location;
}

// Filter and Search Types
export interface ServiceFilters {
    type?: ServiceType[];
    category?: ServiceCategory[];
    location?: {
        lat: number;
        lng: number;
        radius: number; // in km
    };
    priceRange?: {
        min: number;
        max: number;
    };
    rating?: number;
    availability?: {
        date: string;
        time?: string;
    };
    sortBy?: 'price' | 'rating' | 'distance' | 'popularity';
    sortOrder?: 'asc' | 'desc';
}

export interface SearchParams {
    query?: string;
    filters?: ServiceFilters;
    page?: number;
    limit?: number;
}
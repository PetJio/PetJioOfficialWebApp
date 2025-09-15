// Main types export file

// API Types
export * from './api';

// Component Types
export * from './components';

// Redux Store Types
export interface RootState {
    auth: AuthState;
    services: ServicesState;
    bookings: BookingsState;
    notifications: NotificationsState;
    ui: UIState;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
}

export interface ServicesState {
    services: Service[];
    currentService: Service | null;
    providers: ServiceProvider[];
    filters: ServiceFilters;
    loading: boolean;
    error: string | null;
    pagination: {
        page: number;
        limit: number;
        total: number;
    };
}

export interface BookingsState {
    bookings: Booking[];
    currentBooking: Booking | null;
    loading: boolean;
    error: string | null;
}

export interface NotificationsState {
    notifications: Notification[];
    unreadCount: number;
    loading: boolean;
}

export interface UIState {
    theme: 'light' | 'dark';
    language: 'en' | 'hi';
    sidebar: {
        isOpen: boolean;
        collapsed: boolean;
    };
    modals: {
        [key: string]: {
            isOpen: boolean;
            data?: any;
        };
    };
    toast: {
        messages: ToastMessage[];
    };
}

export interface ToastMessage {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    title?: string;
    message: string;
    duration: number;
    timestamp: number;
}

// Form Types
export interface FormState<T = any> {
    values: T;
    errors: Partial<Record<keyof T, string>>;
    touched: Partial<Record<keyof T, boolean>>;
    isValid: boolean;
    isSubmitting: boolean;
    isDirty: boolean;
}

export interface ValidationRule {
    required?: boolean | string;
    pattern?: {
        value: RegExp;
        message: string;
    };
    minLength?: {
        value: number;
        message: string;
    };
    maxLength?: {
        value: number;
        message: string;
    };
    min?: {
        value: number;
        message: string;
    };
    max?: {
        value: number;
        message: string;
    };
    validate?: (value: any, allValues: any) => string | null;
}

export type ValidationRules<T> = Partial<Record<keyof T, ValidationRule>>;

// Event Types
export interface CustomEvent<T = any> {
    type: string;
    payload: T;
    timestamp: number;
    source?: string;
}

// Utility Types
export type Nullable<T> = T | null;
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Required<T, K extends keyof T> = T & Required<Pick<T, K>>;
export type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Status and State Types
export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed';
export type ModalState = 'closed' | 'opening' | 'open' | 'closing';
export type ConnectionStatus = 'online' | 'offline' | 'connecting' | 'reconnecting';

// Configuration Types
export interface AppConfig {
    apiBaseUrl: string;
    environment: 'development' | 'staging' | 'production';
    features: {
        [key: string]: boolean;
    };
    limits: {
        maxFileSize: number;
        maxImageWidth: number;
        maxImageHeight: number;
        sessionTimeout: number;
    };
    external: {
        googleMapsApiKey?: string;
        stripePublishableKey?: string;
        firebaseConfig?: any;
    };
}

// Error Types
export interface AppError {
    code: string;
    message: string;
    details?: any;
    timestamp: number;
    stack?: string;
}

export interface ValidationError {
    field: string;
    message: string;
    value?: any;
}

// Component State Types
export interface ComponentState<T = any> {
    data: T | null;
    loading: boolean;
    error: AppError | null;
    lastUpdated: number | null;
}

// Async Action Types
export interface AsyncAction<T = any> {
    type: string;
    payload?: T;
    meta?: {
        requestId: string;
        arg: any;
    };
    error?: {
        name: string;
        message: string;
        code?: string;
    };
}

// Theme Types
export interface ThemeColors {
    primary: string;
    secondary: string;
    success: string;
    danger: string;
    warning: string;
    info: string;
    light: string;
    dark: string;
    muted: string;
}

export interface Theme {
    colors: ThemeColors;
    fonts: {
        primary: string;
        secondary: string;
        mono: string;
    };
    breakpoints: {
        xs: number;
        sm: number;
        md: number;
        lg: number;
        xl: number;
        xxl: number;
    };
    spacing: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        xxl: string;
    };
    borderRadius: {
        none: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        full: string;
    };
    shadows: {
        sm: string;
        md: string;
        lg: string;
        xl: string;
    };
}

// Re-export commonly used types from the legacy files
export * from '../Constants/Constants.js';
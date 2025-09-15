import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Custom toast styles and configurations
const defaultToastConfig = {
    position: "top-right",
    autoClose: 4000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    style: {
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        fontSize: '14px',
        fontWeight: '500',
    }
};

// Success toast with custom styling
export const showSuccessToast = (message, options = {}) => {
    return toast.success(message, {
        ...defaultToastConfig,
        style: {
            ...defaultToastConfig.style,
            background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
            color: '#ffffff',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
        },
        icon: '🎉',
        ...options
    });
};

// Error toast with custom styling
export const showErrorToast = (message, options = {}) => {
    return toast.error(message, {
        ...defaultToastConfig,
        style: {
            ...defaultToastConfig.style,
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: '#ffffff',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
        },
        icon: '❌',
        ...options
    });
};

// Info toast with custom styling
export const showInfoToast = (message, options = {}) => {
    return toast.info(message, {
        ...defaultToastConfig,
        style: {
            ...defaultToastConfig.style,
            background: 'linear-gradient(135deg, #58b9d0 0%, #3b82f6 100%)',
            color: '#ffffff',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
        },
        icon: 'ℹ️',
        ...options
    });
};

// Warning toast with custom styling
export const showWarningToast = (message, options = {}) => {
    return toast.warning(message, {
        ...defaultToastConfig,
        style: {
            ...defaultToastConfig.style,
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            color: '#ffffff',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
        },
        icon: '⚠️',
        ...options
    });
};

// Special celebration toast for successful registrations
export const showRegistrationSuccessToast = (serviceName, userId = null) => {
    const message = userId 
        ? `🎊 ${serviceName} registration successful! Your User ID is ${userId}. Welcome to PetJio!`
        : `🎊 ${serviceName} registration successful! Welcome to PetJio!`;
    
    return toast.success(message, {
        ...defaultToastConfig,
        autoClose: 6000,
        style: {
            ...defaultToastConfig.style,
            background: 'linear-gradient(135deg, #ff59d8 0%, #58b9d0 100%)',
            color: '#ffffff',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            backdropFilter: 'blur(15px)',
            fontSize: '15px',
            fontWeight: '600',
            padding: '16px 20px',
        },
        icon: '🚀',
    });
};

// Address auto-fill success toast
export const showAddressAutoFillToast = () => {
    return toast.success('📍 Address auto-filled successfully!', {
        ...defaultToastConfig,
        autoClose: 3000,
        style: {
            ...defaultToastConfig.style,
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: '#ffffff',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
        },
        icon: '✨',
    });
};

export default {
    success: showSuccessToast,
    error: showErrorToast,
    info: showInfoToast,
    warning: showWarningToast,
    registrationSuccess: showRegistrationSuccessToast,
    addressAutoFill: showAddressAutoFillToast,
};
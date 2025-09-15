import { useState, useCallback } from 'react';

export const usePetParentToast = () => {
    const [toast, setToast] = useState({
        isVisible: false,
        message: '',
        type: 'success',
        title: ''
    });

    const showToast = useCallback((message, type = 'success', title = '', duration = 5000) => {
        setToast({
            isVisible: true,
            message,
            type,
            title
        });

        // Auto-hide after duration
        setTimeout(() => {
            hideToast();
        }, duration);
    }, []);

    const hideToast = useCallback(() => {
        setToast(prev => ({
            ...prev,
            isVisible: false
        }));
    }, []);

    const showSuccessToast = useCallback((message = 'Registration successful!', title = 'Success') => {
        showToast(message, 'success', title);
    }, [showToast]);

    const showCelebrationToast = useCallback((message = 'Your journey starts here!', title = 'Welcome to PetJio!') => {
        showToast(message, 'celebration', title, 6000); // Longer duration for celebration
    }, [showToast]);

    const showErrorToast = useCallback((message = 'Something went wrong. Please try again.', title = 'Error') => {
        showToast(message, 'error', title);
    }, [showToast]);

    const showAddressAutoFillToast = useCallback((message = 'Address auto-filled successfully!', title = 'Address Updated') => {
        showToast(message, 'info', title, 3000);
    }, [showToast]);

    return {
        toast,
        showToast,
        hideToast,
        showSuccessToast,
        showCelebrationToast,
        showErrorToast,
        showAddressAutoFillToast
    };
};

export default usePetParentToast;
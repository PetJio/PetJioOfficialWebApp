// Custom Hooks
export { default as usePetParentToast } from './usePetParentToast.js';

// Search and Filter Hooks
// Note: debounce function available in utils/helpers.js

// Custom hooks for common functionality
import { useState, useEffect, useCallback } from 'react';

// Modal management hook
export const useModal = (initialState = false) => {
    const [isOpen, setIsOpen] = useState(initialState);

    const openModal = useCallback(() => setIsOpen(true), []);
    const closeModal = useCallback(() => setIsOpen(false), []);
    const toggleModal = useCallback(() => setIsOpen(prev => !prev), []);

    return {
        isOpen,
        openModal,
        closeModal,
        toggleModal,
        setIsOpen
    };
};

// Local storage hook

export const useLocalStorage = (key, initialValue) => {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    });

    const setValue = useCallback((value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error(`Error setting localStorage key "${key}":`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setValue];
};

// Form validation hook
export const useFormValidation = (initialValues, validationRules) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const validateField = useCallback((name, value) => {
        const rule = validationRules[name];
        if (!rule) return null;

        if (rule.required && (!value || value.toString().trim() === '')) {
            return typeof rule.required === 'string' ? rule.required : `${name} is required`;
        }

        if (value && rule.pattern && !rule.pattern.value.test(value)) {
            return rule.pattern.message || `${name} format is invalid`;
        }

        if (value && rule.minLength && value.length < rule.minLength.value) {
            return rule.minLength.message || `${name} must be at least ${rule.minLength.value} characters`;
        }

        if (value && rule.maxLength && value.length > rule.maxLength.value) {
            return rule.maxLength.message || `${name} must be at most ${rule.maxLength.value} characters`;
        }

        if (rule.validate && typeof rule.validate === 'function') {
            return rule.validate(value, values);
        }

        return null;
    }, [validationRules, values]);

    const handleChange = useCallback((name, value) => {
        setValues(prev => ({ ...prev, [name]: value }));

        if (touched[name]) {
            const error = validateField(name, value);
            setErrors(prev => ({ ...prev, [name]: error }));
        }
    }, [touched, validateField]);

    const handleBlur = useCallback((name) => {
        setTouched(prev => ({ ...prev, [name]: true }));
        const error = validateField(name, values[name]);
        setErrors(prev => ({ ...prev, [name]: error }));
    }, [values, validateField]);

    const validateAll = useCallback(() => {
        const newErrors = {};
        const newTouched = {};

        for (const name in validationRules) {
            newTouched[name] = true;
            const error = validateField(name, values[name]);
            if (error) {
                newErrors[name] = error;
            }
        }

        setErrors(newErrors);
        setTouched(newTouched);

        return Object.keys(newErrors).length === 0;
    }, [validationRules, values, validateField]);

    const reset = useCallback(() => {
        setValues(initialValues);
        setErrors({});
        setTouched({});
    }, [initialValues]);

    return {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        validateAll,
        reset,
        isValid: Object.keys(errors).length === 0
    };
};

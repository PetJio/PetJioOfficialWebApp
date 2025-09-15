// Validation utility functions

import { VALIDATION_RULES } from '../constants';

// Email validation
export const validateEmail = (email) => {
    if (!email) return VALIDATION_RULES.EMAIL.required;
    if (!VALIDATION_RULES.EMAIL.pattern.value.test(email)) {
        return VALIDATION_RULES.EMAIL.pattern.message;
    }
    return null;
};

// Mobile validation
export const validateMobile = (mobile) => {
    if (!mobile) return VALIDATION_RULES.MOBILE.required;
    if (!VALIDATION_RULES.MOBILE.pattern.value.test(mobile)) {
        return VALIDATION_RULES.MOBILE.pattern.message;
    }
    return null;
};

// Password validation
export const validatePassword = (password) => {
    if (!password) return VALIDATION_RULES.PASSWORD.required;
    if (password.length < VALIDATION_RULES.PASSWORD.minLength.value) {
        return VALIDATION_RULES.PASSWORD.minLength.message;
    }
    return null;
};

// Name validation
export const validateName = (name) => {
    if (!name) return VALIDATION_RULES.NAME.required;
    if (name.length < VALIDATION_RULES.NAME.minLength.value) {
        return VALIDATION_RULES.NAME.minLength.message;
    }
    return null;
};

// Required field validation
export const validateRequired = (value, fieldName = 'This field') => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
        return `${fieldName} is required`;
    }
    return null;
};

// Pin code validation
export const validatePinCode = (pinCode) => {
    if (!pinCode) return 'Pin code is required';
    const pinCodeRegex = /^[0-9]{6}$/;
    if (!pinCodeRegex.test(pinCode)) {
        return 'Pin code must be 6 digits';
    }
    return null;
};

// URL validation
export const validateUrl = (url) => {
    if (!url) return 'URL is required';
    try {
        new URL(url);
        return null;
    } catch (error) {
        return 'Please enter a valid URL';
    }
};

// File validation
export const validateFile = (file, options = {}) => {
    const {
        maxSize = 5 * 1024 * 1024, // 5MB default
        allowedTypes = ['image/jpeg', 'image/png', 'image/gif'],
        required = false
    } = options;

    if (!file && required) {
        return 'File is required';
    }

    if (!file) return null;

    if (file.size > maxSize) {
        return `File size must be less than ${Math.round(maxSize / (1024 * 1024))}MB`;
    }

    if (!allowedTypes.includes(file.type)) {
        return `File type must be one of: ${allowedTypes.join(', ')}`;
    }

    return null;
};

// Age validation
export const validateAge = (age, min = 0, max = 120) => {
    if (!age) return 'Age is required';
    const numAge = parseInt(age, 10);
    if (isNaN(numAge)) return 'Age must be a number';
    if (numAge < min || numAge > max) {
        return `Age must be between ${min} and ${max}`;
    }
    return null;
};

// Date validation
export const validateDate = (date, options = {}) => {
    const { required = false, minDate, maxDate } = options;

    if (!date && required) {
        return 'Date is required';
    }

    if (!date) return null;

    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
        return 'Please enter a valid date';
    }

    if (minDate && dateObj < new Date(minDate)) {
        return `Date must be after ${new Date(minDate).toLocaleDateString()}`;
    }

    if (maxDate && dateObj > new Date(maxDate)) {
        return `Date must be before ${new Date(maxDate).toLocaleDateString()}`;
    }

    return null;
};

// Form validation helper
export const validateForm = (data, rules) => {
    const errors = {};
    let isValid = true;

    for (const field in rules) {
        const rule = rules[field];
        const value = data[field];
        let error = null;

        // Required validation
        if (rule.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
            error = rule.required === true ? `${field} is required` : rule.required;
        }

        // Pattern validation
        if (!error && value && rule.pattern) {
            if (!rule.pattern.value.test(value)) {
                error = rule.pattern.message || `${field} format is invalid`;
            }
        }

        // Min length validation
        if (!error && value && rule.minLength) {
            if (value.length < rule.minLength.value) {
                error = rule.minLength.message || `${field} must be at least ${rule.minLength.value} characters`;
            }
        }

        // Max length validation
        if (!error && value && rule.maxLength) {
            if (value.length > rule.maxLength.value) {
                error = rule.maxLength.message || `${field} must be at most ${rule.maxLength.value} characters`;
            }
        }

        // Custom validation function
        if (!error && rule.validate && typeof rule.validate === 'function') {
            error = rule.validate(value, data);
        }

        if (error) {
            errors[field] = error;
            isValid = false;
        }
    }

    return { errors, isValid };
};

// Password strength checker
export const checkPasswordStrength = (password) => {
    if (!password) return { strength: 'weak', score: 0, suggestions: ['Enter a password'] };

    let score = 0;
    const suggestions = [];

    // Length check
    if (password.length >= 8) {
        score += 1;
    } else {
        suggestions.push('Use at least 8 characters');
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
        score += 1;
    } else {
        suggestions.push('Add uppercase letters');
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
        score += 1;
    } else {
        suggestions.push('Add lowercase letters');
    }

    // Number check
    if (/\d/.test(password)) {
        score += 1;
    } else {
        suggestions.push('Add numbers');
    }

    // Special character check
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        score += 1;
    } else {
        suggestions.push('Add special characters');
    }

    let strength = 'weak';
    if (score >= 4) strength = 'strong';
    else if (score >= 3) strength = 'medium';

    return { strength, score, suggestions };
};
import React, { useState, useEffect } from 'react';
import { validateRequired, validatePinCode } from '../../utils/validators';
import { INDIAN_STATES } from '../../constants/location';

const AddressForm = ({ 
    values = {},
    errors = {},
    onChange,
    onPincodeChange,
    disabled = false
}) => {
    const [localErrors, setLocalErrors] = useState({});

    const handleInputChange = (field, value) => {
        // Clear local error when user starts typing
        if (localErrors[field]) {
            setLocalErrors(prev => ({ ...prev, [field]: null }));
        }

        onChange?.(field, value);

        // Special handling for pincode
        if (field === 'pinCode' && value.length === 6) {
            onPincodeChange?.(value);
        }
    };

    const validateField = (field, value) => {
        let error = null;

        switch (field) {
            case 'pinCode':
                error = validatePinCode(value);
                break;
            case 'city':
            case 'state':
            case 'address':
                error = validateRequired(value, field);
                break;
            default:
                break;
        }

        setLocalErrors(prev => ({ ...prev, [field]: error }));
        return error;
    };

    const handleBlur = (field, value) => {
        validateField(field, value);
    };

    const getFieldError = (field) => {
        return errors[field] || localErrors[field];
    };

    return (
        <div className="address-form space-y-4">
            {/* Pincode Field */}
            <div className="form-field">
                <label htmlFor="pinCode" className="block text-sm font-medium text-gray-700 mb-1">
                    Pincode *
                </label>
                <input
                    type="text"
                    id="pinCode"
                    name="pinCode"
                    value={values.pinCode || ''}
                    onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, ''); // Only allow digits
                        if (value.length <= 6) {
                            handleInputChange('pinCode', value);
                        }
                    }}
                    onBlur={(e) => handleBlur('pinCode', e.target.value)}
                    disabled={disabled}
                    placeholder="Enter 6-digit pincode"
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                        getFieldError('pinCode')
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                            : 'border-gray-300 focus:border-blue-500'
                    } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
                    maxLength={6}
                />
                {getFieldError('pinCode') && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 000 2v4a1 1 0 102 0V7a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {getFieldError('pinCode')}
                    </p>
                )}
            </div>

            {/* Address Field */}
            <div className="form-field">
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                </label>
                <textarea
                    id="address"
                    name="address"
                    value={values.address || ''}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    onBlur={(e) => handleBlur('address', e.target.value)}
                    disabled={disabled}
                    placeholder="Enter your complete address"
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-vertical ${
                        getFieldError('address')
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                            : 'border-gray-300 focus:border-blue-500'
                    } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
                />
                {getFieldError('address') && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 000 2v4a1 1 0 102 0V7a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {getFieldError('address')}
                    </p>
                )}
            </div>

            {/* City and State Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* City Field */}
                <div className="form-field">
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                        City *
                    </label>
                    <input
                        type="text"
                        id="city"
                        name="city"
                        value={values.city || ''}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        onBlur={(e) => handleBlur('city', e.target.value)}
                        disabled={disabled}
                        placeholder="Enter city"
                        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                            getFieldError('city')
                                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:border-blue-500'
                        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
                    />
                    {getFieldError('city') && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 000 2v4a1 1 0 102 0V7a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {getFieldError('city')}
                        </p>
                    )}
                </div>

                {/* State Field */}
                <div className="form-field">
                    <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                        State *
                    </label>
                    <select
                        id="state"
                        name="state"
                        value={values.state || ''}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        onBlur={(e) => handleBlur('state', e.target.value)}
                        disabled={disabled}
                        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                            getFieldError('state')
                                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:border-blue-500'
                        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
                    >
                        <option value="">Select State</option>
                        {INDIAN_STATES.map((state) => (
                            <option key={state.code} value={state.name}>
                                {state.name}
                            </option>
                        ))}
                    </select>
                    {getFieldError('state') && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 000 2v4a1 1 0 102 0V7a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {getFieldError('state')}
                        </p>
                    )}
                </div>
            </div>

            {/* Landmark Field (Optional) */}
            <div className="form-field">
                <label htmlFor="landmark" className="block text-sm font-medium text-gray-700 mb-1">
                    Landmark (Optional)
                </label>
                <input
                    type="text"
                    id="landmark"
                    name="landmark"
                    value={values.landmark || ''}
                    onChange={(e) => handleInputChange('landmark', e.target.value)}
                    disabled={disabled}
                    placeholder="Enter nearby landmark"
                    className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 border-gray-300 focus:border-blue-500 ${
                        disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
                    }`}
                />
            </div>

            {/* Location Coordinates (Hidden/Display Only) */}
            {values.lat && values.lng && (
                <div className="coordinates-display p-3 bg-gray-50 rounded-md">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Location Coordinates:</h4>
                    <div className="text-xs text-gray-600 space-y-1">
                        <div>Latitude: {values.lat.toFixed(6)}</div>
                        <div>Longitude: {values.lng.toFixed(6)}</div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AddressForm;
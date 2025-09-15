import React, { useState, useEffect } from 'react';
import { Modal } from 'flowbite-react';
import MapContainer from './MapContainer';
import AddressForm from './AddressForm';
import Button from '../Button/Button';
import { getStorageItem, setStorageItem } from '../../utils/helpers';
import { validateRequired, validatePinCode } from '../../utils/validators';
import { geocodeService } from '../../services/geocode';

const LocationSelector = ({
    setValue,
    watch,
    errors,
    trigger,
    storageKey = 'vetLocation',
    required = true,
    label = 'Location',
    placeholder = 'Select your location'
}) => {
    // Component state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMapFullscreen, setIsMapFullscreen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Location data state
    const [locationData, setLocationData] = useState({
        lat: null,
        lng: null,
        address: '',
        city: '',
        state: '',
        pinCode: '',
        landmark: '',
        formattedAddress: '',
    });

    // Form state
    const [formValues, setFormValues] = useState(locationData);
    const [formErrors, setFormErrors] = useState({});
    const [hasLocationSelected, setHasLocationSelected] = useState(false);

    // Load saved location on mount
    useEffect(() => {
        const savedLocation = getStorageItem(storageKey);
        if (savedLocation) {
            setLocationData(savedLocation);
            setFormValues(savedLocation);
            setHasLocationSelected(true);

            // Update form values
            Object.keys(savedLocation).forEach(key => {
                if (setValue && savedLocation[key] !== null && savedLocation[key] !== '') {
                    setValue(key, savedLocation[key]);
                }
            });
        }
    }, [storageKey, setValue]);

    // Watch for external form changes
    const watchedValues = watch ? {
        lat: watch('lat'),
        lng: watch('lng'),
        address: watch('address'),
        city: watch('city'),
        state: watch('state'),
        pinCode: watch('pinCode'),
        landmark: watch('landmark'),
    } : {};

    useEffect(() => {
        if (watch && Object.values(watchedValues).some(val => val !== undefined)) {
            const newData = { ...locationData, ...watchedValues };
            setLocationData(newData);
            setFormValues(newData);
        }
    }, [watchedValues, watch]);

    // Handle pincode lookup
    const handlePincodeChange = useCallback(async (pincode) => {
        if (pincode.length !== 6) return;

        setLoading(true);
        setError(null);

        try {
            const locationInfo = await geocodeService.getLocationFromPincode(pincode);

            if (locationInfo) {
                const updatedData = {
                    ...formValues,
                    pinCode: pincode,
                    city: locationInfo.city || formValues.city,
                    state: locationInfo.state || formValues.state,
                    lat: locationInfo.lat || formValues.lat,
                    lng: locationInfo.lng || formValues.lng,
                };

                setFormValues(updatedData);
            }
        } catch (err) {
            setError('Invalid pincode or unable to fetch location data');
            console.error('Pincode lookup error:', err);
        } finally {
            setLoading(false);
        }
    }, [formValues]);

    // Handle map location selection
    const handleMapLocationSelect = (location) => {
        const updatedData = {
            ...formValues,
            ...location
        };

        setFormValues(updatedData);
        setError(null);
    };

    // Handle form field changes
    const handleFormChange = (field, value) => {
        setFormValues(prev => ({
            ...prev,
            [field]: value
        }));

        // Clear error when user starts typing
        if (formErrors[field]) {
            setFormErrors(prev => ({
                ...prev,
                [field]: null
            }));
        }
    };

    // Validate form
    const validateForm = () => {
        const errors = {};

        if (required) {
            if (!formValues.lat || !formValues.lng) {
                errors.location = 'Please select a location on the map';
            }

            const addressError = validateRequired(formValues.address, 'Address');
            if (addressError) errors.address = addressError;

            const cityError = validateRequired(formValues.city, 'City');
            if (cityError) errors.city = cityError;

            const stateError = validateRequired(formValues.state, 'State');
            if (stateError) errors.state = stateError;

            const pincodeError = validatePinCode(formValues.pinCode);
            if (pincodeError) errors.pinCode = pincodeError;
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    // Handle save location
    const handleSaveLocation = () => {
        if (!validateForm()) {
            return;
        }

        // Update location data
        setLocationData(formValues);
        setHasLocationSelected(true);

        // Save to localStorage
        setStorageItem(storageKey, formValues);

        // Update form values if setValue function is provided
        if (setValue) {
            Object.keys(formValues).forEach(key => {
                if (formValues[key] !== null && formValues[key] !== '') {
                    setValue(key, formValues[key]);
                }
            });
        }

        // Trigger validation if provided
        if (trigger) {
            trigger(['lat', 'lng', 'address', 'city', 'state', 'pinCode']);
        }

        // Close modal
        setIsModalOpen(false);
    };

    // Handle location detection
    const handleDetectLocation = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by this browser');
            return;
        }

        setLoading(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const locationInfo = await geocodeService.reverseGeocode(latitude, longitude);

                    const detectedLocation = {
                        lat: latitude,
                        lng: longitude,
                        ...locationInfo
                    };

                    setFormValues(prev => ({
                        ...prev,
                        ...detectedLocation
                    }));

                    setLoading(false);
                } catch (err) {
                    setError('Unable to get address for current location');
                    setLoading(false);
                }
            },
            () => {
                setError('Unable to detect your location. Please select manually.');
                setLoading(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    };

    // Get display text for selected location
    const getDisplayText = () => {
        if (!hasLocationSelected || !locationData.address) {
            return placeholder;
        }

        const parts = [
            locationData.address,
            locationData.city,
            locationData.state,
            locationData.pinCode
        ].filter(Boolean);

        return parts.join(', ');
    };

    return (
        <div className="location-selector">
            {/* Location Input Display */}
            <div className="location-input-container">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>

                <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className={`w-full p-3 text-left border rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors ${
                        hasLocationSelected
                            ? 'border-green-300 bg-green-50 text-green-800'
                            : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-50'
                    }`}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <svg
                                className={`w-5 h-5 mr-3 ${hasLocationSelected ? 'text-green-600' : 'text-gray-400'}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className={`truncate ${hasLocationSelected ? 'font-medium' : ''}`}>
                                {getDisplayText()}
                            </span>
                        </div>

                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </button>

                {/* Location Status */}
                {hasLocationSelected && (
                    <div className="mt-2 flex items-center text-sm text-green-600">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Location selected
                    </div>
                )}

                {/* Validation Error */}
                {errors?.exactLocationAddress && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 000 2v4a1 1 0 102 0V7a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.exactLocationAddress}
                    </p>
                )}
            </div>

            {/* Location Selection Modal */}
            <Modal
                show={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                size={isMapFullscreen ? "7xl" : "5xl"}
                className="location-modal"
            >
                <Modal.Header>
                    Select Your Location
                </Modal.Header>

                <Modal.Body className="p-0">
                    <div className={`location-modal-content ${isMapFullscreen ? 'fullscreen' : 'normal'}`}>
                        {/* Error Display */}
                        {error && (
                            <div className="error-banner bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-4">
                                <div className="flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 000 2v4a1 1 0 102 0V7a1 1 0 00-1-1z" clipRule="evenodd" />
                                    </svg>
                                    {error}
                                </div>
                            </div>
                        )}

                        <div className={`grid ${isMapFullscreen ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'} gap-6`}>
                            {/* Map Section */}
                            <div className="map-section">
                                <MapContainer
                                    onLocationSelect={handleMapLocationSelect}
                                    initialLocation={formValues.lat && formValues.lng ? {
                                        lat: formValues.lat,
                                        lng: formValues.lng
                                    } : null}
                                    isFullscreen={isMapFullscreen}
                                    onToggleFullscreen={() => setIsMapFullscreen(!isMapFullscreen)}
                                    disabled={loading}
                                />
                            </div>

                            {/* Form Section */}
                            {!isMapFullscreen && (
                                <div className="form-section p-6">
                                    <div className="mb-6">
                                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                                            Address Details
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            Fill in your address details or detect your current location.
                                        </p>
                                    </div>

                                    {/* Current Location Button */}
                                    <div className="mb-6">
                                        <Button
                                            variant="outline"
                                            onClick={handleDetectLocation}
                                            loading={loading}
                                            disabled={loading}
                                            icon={
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                            }
                                            fullWidth
                                        >
                                            {loading ? 'Detecting Location...' : 'Use Current Location'}
                                        </Button>
                                    </div>

                                    {/* Address Form */}
                                    <AddressForm
                                        values={formValues}
                                        errors={formErrors}
                                        onChange={handleFormChange}
                                        onPincodeChange={handlePincodeChange}
                                        disabled={loading}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer>
                    <div className="flex justify-between items-center w-full">
                        <Button
                            variant="secondary"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Cancel
                        </Button>

                        <div className="flex space-x-2">
                            {isMapFullscreen && (
                                <Button
                                    variant="outline"
                                    onClick={() => setIsMapFullscreen(false)}
                                >
                                    Show Form
                                </Button>
                            )}

                            <Button
                                variant="primary"
                                onClick={handleSaveLocation}
                                disabled={loading}
                                loading={loading}
                            >
                                Save Location
                            </Button>
                        </div>
                    </div>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default LocationSelector;

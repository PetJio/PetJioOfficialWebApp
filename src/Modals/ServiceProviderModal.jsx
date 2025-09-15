import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { IoClose, IoArrowBackOutline } from 'react-icons/io5';
import axios from 'axios';
import { geocodeService } from '../services/geocode.js';
import { LoginImg } from '../assets/images/images';
import CustomToast from '../components/CustomToast/CustomToast.jsx';
import { useCustomToast } from '../hooks/useCustomToast.js';

const ServiceProviderModal = ({
    isOpen,
    onClose,
    onBack
}) => {
    const [isLoadingPincode, setIsLoadingPincode] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    // Initialize custom toast
    const customToast = useCustomToast();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
        reset
    } = useForm();

    const watchPincode = watch('pinCode');

    // Auto-fill address based on pincode
    useEffect(() => {
        if (watchPincode && watchPincode.length === 6) {
            handlePincodeChange(watchPincode);
        }
    }, [watchPincode]);

    const handlePincodeChange = async (pincode) => {
        if (pincode.length !== 6) return;

        setIsLoadingPincode(true);
        try {
            const locationData = await geocodeService.getLocationFromPincode(pincode);

            // Auto-fill the form fields
            if (locationData.city) setValue('city', locationData.city);
            if (locationData.state) setValue('state', locationData.state);
            if (locationData.address) setValue('address', locationData.address);

            customToast.showAddressAutoFillToast('Address auto-filled successfully!', 'Address Updated');
        } catch (error) {
            console.error('Pincode lookup error:', error);
            customToast.showErrorToast('Could not fetch address for this pincode. Please enter manually.', 'Address Error');
        } finally {
            setIsLoadingPincode(false);
        }
    };

    const onSubmit = async (data) => {
        setIsSubmitting(true);

        // Prepare selected roles array
        const selectedRoles = [];
        if (data.grooming) selectedRoles.push('grooming');
        if (data.walking) selectedRoles.push('walking');
        if (data.training) selectedRoles.push('training');
        if (data.boarding) selectedRoles.push('boarding');
        if (data.sitting) selectedRoles.push('sitting');
        if (data.transport) selectedRoles.push('transport');
        if (data.breeder) selectedRoles.push('breeder');
        if (data.ngo) selectedRoles.push('ngo');
        if (data.veterinary) selectedRoles.push('veterinary');
        if (data.paraVet) selectedRoles.push('paraVet');
        if (data.petDiagnostic) selectedRoles.push('petDiagnostic');
        if (data.petStore) selectedRoles.push('petStore');

        // Validate at least one role is selected
        if (selectedRoles.length === 0) {
            customToast.showToast('Please select at least one role', 'error', 'Validation Error');
            setIsSubmitting(false);
            return;
        }

        // Prepare request payload
        const request = {
            lat: data.lat || "",
            lng: data.lng || "",
            address: data.address || "",
            pinCode: data.pinCode,
            email: data.email,
            mobile: data.mobile,
            city: data.city,
            state: data.state,
            firstName: data.firstName,
            lastName: data.lastName,
            businessName: data.businessName,
            roles: selectedRoles
        };

        console.log('Service Provider Registration Request:', request);

        try {
            const response = await axios.post('https://admin.petgeo.in/api/user', request, {
                headers: {
                    'Accept': 'application/json, text/plain, */*',
                    'Accept-Language': 'en-US,en;q=0.9,bn;q=0.8',
                    'Connection': 'keep-alive',
                    'Content-Type': 'application/json',
                    'Origin': 'https://petjio.in',
                    'Referer': 'https://petjio.in/',
                    'Sec-Fetch-Dest': 'empty',
                    'Sec-Fetch-Mode': 'cors',
                    'Sec-Fetch-Site': 'cross-site',
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
                    'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
                    'sec-ch-ua-mobile': '?0',
                    'sec-ch-ua-platform': '"Windows"'
                }
            });

            console.log('Service Provider Registration Response:', response.data);
            customToast.showToast('Welcome to PetJio! Your service provider registration was successful.', 'success', 'Welcome to PetJio!');
            reset();
            
            // Delay closing the modal to allow toast to display
            setTimeout(() => {
                onClose();
            }, 2000);
        } catch (error) {
            console.error('Service Provider Registration Error:', error);

            if (error.response) {
                const errorMessage = error.response.data?.message || 'Registration failed. Please try again.';
                customToast.showToast(errorMessage, 'error', 'Registration Error');
            } else {
                customToast.showToast('Network error. Please check your connection.', 'error', 'Network Error');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Custom Toast - appears above modal */}
            <CustomToast
                isVisible={customToast.toast.isVisible}
                message={customToast.toast.message}
                type={customToast.toast.type}
                title={customToast.toast.title}
                onClose={customToast.hideToast}
            />

            {/* Custom Modal Backdrop */}
            <div
                className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
                <div
                    className="relative w-full max-w-6xl bg-gradient-to-br from-[#f1d9ff] via-[#ffeef9] to-[#ffe6f7]
                               rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] shadow-2xl overflow-hidden
                               max-h-[calc(100vh-32px)] flex flex-col animate-fadeIn"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-[10001]
                                 bg-white/95 hover:bg-white rounded-full p-2.5
                                 shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-90
                                 border-2 border-[#ff59d8]/20 hover:border-[#ff59d8]/40"
                    >
                        <IoClose className="text-2xl text-[#ff59d8]" />
                    </button>

                    {/* Back Button */}
                    {onBack && (
                        <button
                            onClick={onBack}
                            className="absolute top-4 left-4 z-[10001]
                                     bg-white/95 hover:bg-white rounded-full p-2.5
                                     shadow-xl transition-all duration-300 hover:scale-110
                                     border-2 border-[#58b9d0]/20 hover:border-[#58b9d0]/40"
                        >
                            <IoArrowBackOutline className="text-2xl text-[#58b9d0]" />
                        </button>
                    )}

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                        {/* Left Content - Form */}
                        <div className="flex-1 flex items-start justify-center p-6 md:p-8 lg:p-12 overflow-y-auto">
                            <div className="w-full max-w-lg">
                                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#58b9d0] to-[#ff59d8] bg-clip-text text-transparent mb-8 text-center">
                                    Service Provider
                                </h1>

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                    {/* Personal Information Section */}
                                    <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
                                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    First Name <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter your first name"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('firstName', { required: 'First Name is required' })}
                                                />
                                                {errors.firstName && (
                                                    <span className="text-red-500 text-sm">{errors.firstName.message}</span>
                                                )}
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Last Name <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter your last name"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('lastName', { required: 'Last Name is required' })}
                                                />
                                                {errors.lastName && (
                                                    <span className="text-red-500 text-sm">{errors.lastName.message}</span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                            <input
                                                type="email"
                                                placeholder="Enter your email"
                                                className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                {...register('email', {
                                                    pattern: {
                                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                        message: 'Invalid email address'
                                                    }
                                                })}
                                            />
                                            {errors.email && (
                                                <span className="text-red-500 text-sm">{errors.email.message}</span>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Mobile Number <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="tel"
                                                    placeholder="Enter your mobile number"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('mobile', {
                                                        required: 'Mobile number is required',
                                                        pattern: {
                                                            value: /^[0-9]{10}$/,
                                                            message: 'Mobile number must be 10 digits'
                                                        }
                                                    })}
                                                />
                                                {errors.mobile && (
                                                    <span className="text-red-500 text-sm">{errors.mobile.message}</span>
                                                )}
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter your business name"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('businessName')}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Location Details Section */}
                                    <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
                                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Location Details</h2>

                                        <div className="mb-4">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Pin Code <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    placeholder="Pin Code"
                                                    maxLength="6"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('pinCode', {
                                                        required: 'Pin Code is required',
                                                        pattern: {
                                                            value: /^[0-9]{6}$/,
                                                            message: 'Please enter a valid 6-digit pin code'
                                                        }
                                                    })}
                                                />
                                                {isLoadingPincode && (
                                                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-[#58b9d0]"></div>
                                                    </div>
                                                )}
                                            </div>
                                            {errors.pinCode && (
                                                <span className="text-red-500 text-sm">{errors.pinCode.message}</span>
                                            )}
                                        </div>

                                        <div className="mb-4">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                            <input
                                                type="text"
                                                placeholder="Enter Address"
                                                className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                {...register('address')}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter City"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('city')}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter State"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('state')}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Roles Section */}
                                    <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
                                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                                            Roles <span className="text-red-500">*</span>
                                        </h2>
                                        <p className="text-gray-600 mb-4">Select Roles</p>

                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('grooming')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Grooming</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('walking')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Walking</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('training')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Training</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('boarding')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Boarding</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('sitting')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Sitting</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('transport')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Transport</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('breeder')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Breeder</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('ngo')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">N G O</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('veterinary')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Veterinary</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('paraVet')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Para Vet</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('petDiagnostic')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Pet Diagnostic</span>
                                            </label>

                                            <label className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    {...register('petStore')}
                                                    className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Pet Store</span>
                                            </label>
                                        </div>
                                        <p className="text-sm text-gray-600 mt-2">Please select at least one role</p>
                                    </div>

                                    {/* Register Button */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-gradient-to-r from-[#58b9d0] to-[#ff59d8] text-white font-semibold py-4 px-6 rounded-2xl hover:scale-105 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                                    >
                                        {isSubmitting ? 'Registering...' : 'Register'}
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="hidden lg:block lg:w-1/2 relative">
                            <img src={LoginImg} alt="Service Provider Registration" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#f1d9ff]/30" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Add CSS animation styles */}
            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>
        </>
    );
};

export default ServiceProviderModal;
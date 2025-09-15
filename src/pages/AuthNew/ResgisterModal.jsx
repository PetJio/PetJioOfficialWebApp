import { FcGoogle } from 'react-icons/fc';
import { LoginImg } from '../../assets/images/images';
import { Modal } from 'flowbite-react';
import React, { useState, useEffect } from 'react';
import LoginModal from './LoginModal';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { registerUser } from '../../reducers/AuthSlice';
import { toast } from 'react-toastify';
import { FaFacebookF } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import PetDetailsModal from '../../Modals/PetDetails.jsx';
import { IoArrowBackOutline } from '../../assets/icons/index.jsx';
import { IoClose } from 'react-icons/io5';
import axios from 'axios';
import { petgeoService } from '../../services/petgeo.js';
import { geocodeService } from '../../services/geocode.js';
import CustomToast from '../../components/CustomToast/CustomToast.jsx';
import { useCustomToast } from '../../hooks/useCustomToast.js';

const RegisterModal = ({
    openRegistrationModal,
    setOpenRegistrationModal,
    openLoginModal,
    setOpenLoginModal,
    setOpenPetDetailsModal,
    type,
    setPreModalSet,
    setOpenRegisterAsModal,
}) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [error, setError] = useState([]);
    const [isLoadingPincode, setIsLoadingPincode] = useState(false);
    
    // Initialize Pet Parent toast for USER type
    const petParentToast = useCustomToast();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm();

    const watchPincode = watch('postalCode');

    // Auto-fill address based on pincode
    useEffect(() => {
        if (watchPincode && watchPincode.length === 6 && type === 'USER') {
            handlePincodeChange(watchPincode);
        }
    }, [watchPincode, type]);

    const handlePincodeChange = async (pincode) => {
        if (pincode.length !== 6) return;

        setIsLoadingPincode(true);
        try {
            const locationData = await geocodeService.getLocationFromPincode(pincode);

            // Auto-fill the form fields
            if (locationData.city) setValue('city', locationData.city);
            if (locationData.state) setValue('state', locationData.state);
            if (locationData.address) setValue('street', locationData.address);

            // Use custom Pet Parent toast for USER type, regular toast for others
            if (type === 'USER') {
                petParentToast.showToast('Address auto-filled from pincode. Please verify and update if needed.', 'info', 'Address Auto-Filled');
            } else {
                toast.success('Address auto-filled successfully!');
            }
        } catch (error) {
            console.error('Pincode lookup error:', error);
            
            // Use custom Pet Parent toast for USER type, regular toast for others
            if (type === 'USER') {
                petParentToast.showToast('Could not fetch address for this pincode. Please enter manually.', 'error', 'Address Error');
            } else {
                toast.error('Could not fetch address for this pincode. Please enter manually.');
            }
        } finally {
            setIsLoadingPincode(false);
        }
    };

    const onSubmit = async (data) => {
        let request;

        if (type === 'USER') {
            // Pet Parent registration - use new API endpoint and format
            const selectedPets = data.petTypes ? (Array.isArray(data.petTypes) ? data.petTypes.join(', ') : data.petTypes) : "cat, dog";

            request = {
                lat: data.lat || 21.6334336, // Default coordinates or get from location
                lng: data.lng || 88.22784,
                address: `${data.street}, ${data.city}, ${data.state}`,
                pinCode: data.postalCode,
                email: data.email,
                mobile: data.phoneNo,
                city: data.city,
                state: data.state,
                firstName: data.first_name,
                lastName: data.last_name,
                roles: ["user"],
                petOwnerServices: {
                    pets: selectedPets
                }
            };
        } else {
            // Other registrations - use existing format
            request = {
                ...data,
                role: type.toLowerCase().replace(/ /g, ''),
            };
        }

        console.log(data, 'DATADATA');
        console.log('Request payload:', request);

        try {
            let response;
            if (type === 'USER') {
                // Use dedicated PetGeo service for Pet Parent registration
                response = await petgeoService.registerPetParent(request);
                console.log('PetGeo API Response:', response);
            } else {
                // Use existing registration API for other types
                response = await axios.post(
                    'https://ufggygtfm4.execute-api.ap-south-1.amazonaws.com/dev/register',
                    request,
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    }
                );
                console.log('Registration API Response:', response.data);
            }

            // Use custom Pet Parent toast for USER type, regular toast for others
            if (type === 'USER') {
                petParentToast.showToast('Welcome to the PetJio family! Your pet journey starts here!', 'success', 'Welcome to PetJio!');
            } else {
                toast.success('Registration successful!');
            }

             setTimeout(() => {
                 setOpenRegistrationModal(false);
            }, 2000);

            // Handle success (optional)
        } catch (error) {
            console.error('Registration Error:', error);

            // Use custom Pet Parent toast for USER type, regular toast for others
            if (type === 'USER') {
                if (error.message) {
                    petParentToast.showToast(error.message, 'error', 'Registration Error');
                } else if (error.response) {
                    const errorMessage = error.response.data?.message || 'Registration failed. Please try again.';
                    petParentToast.showToast(errorMessage, 'error', 'Registration Error');
                    setError(error.response.data?.errors || []);
                } else {
                    petParentToast.showToast('Network error. Please check your connection.', 'error', 'Network Error');
                }
            } else {
                if (error.message) {
                    toast.error(error.message);
                } else if (error.response) {
                    const errorMessage = error.response.data?.message || 'Registration failed. Please try again.';
                    toast.error(errorMessage);
                    setError(error.response.data?.errors || []);
                } else {
                    toast.error('Network error. Please check your connection.');
                }
            }
        } finally {
           
        }
    };

    const handleLogin = () => {
        setOpenRegistrationModal(false);
        setOpenLoginModal(true);
    };

    const handleBackClick = () => {
        setOpenRegistrationModal(false);
        // Open the Register As modal
        if (setOpenRegisterAsModal && typeof setOpenRegisterAsModal === 'function') {
            setOpenRegisterAsModal(true);
        }
        // Also handle legacy modal set if exists
        if (setPreModalSet && typeof setPreModalSet === 'function') {
            setPreModalSet(true);
        }
    };

    // Render Pet Parent registration with custom modal design similar to Register As modal
    if (type === 'USER' && openRegistrationModal) {
        return (
            <>
                {/* Pet Parent Custom Toast - appears above modal */}
                <CustomToast
                    isVisible={petParentToast.toast.isVisible}
                    message={petParentToast.toast.message}
                    type={petParentToast.toast.type}
                    title={petParentToast.toast.title}
                    onClose={petParentToast.hideToast}
                />

                {/* Custom Modal Backdrop */}
                <div
                    className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm"
                    onClick={() => setOpenRegistrationModal(false)}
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
                            onClick={() => setOpenRegistrationModal(false)}
                            className="absolute top-4 right-4 z-[10001]
                                     bg-white/95 hover:bg-white rounded-full p-2.5
                                     shadow-xl transition-all duration-300 hover:scale-110 hover:rotate-90
                                     border-2 border-[#ff59d8]/20 hover:border-[#ff59d8]/40"
                        >
                            <IoClose className="text-2xl text-[#ff59d8]" />
                        </button>

                        {/* Back Button */}
                        <button
                            onClick={handleBackClick}
                            className="absolute top-4 left-4 z-[10001]
                                     bg-white/95 hover:bg-white rounded-full p-2.5
                                     shadow-xl transition-all duration-300 hover:scale-110
                                     border-2 border-[#58b9d0]/20 hover:border-[#58b9d0]/40"
                        >
                            <IoArrowBackOutline className="text-2xl text-[#58b9d0]" />
                        </button>

                        {/* Main Content */}
                        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                            {/* Left Content - Form */}
                            <div className="flex-1 flex items-start justify-center p-6 md:p-8 lg:p-12 overflow-y-auto">
                                <div className="w-full max-w-lg">
                                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#58b9d0] to-[#ff59d8] bg-clip-text text-transparent mb-8 text-center">
                                        Pet Parent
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
                                                        {...register('first_name', { required: 'First Name is required' })}
                                                    />
                                                    {errors.first_name && (
                                                        <span className="text-red-500 text-sm">{errors.first_name.message}</span>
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
                                                        {...register('last_name', { required: 'Last Name is required' })}
                                                    />
                                                    {errors.last_name && (
                                                        <span className="text-red-500 text-sm">{errors.last_name.message}</span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                                <input
                                                    type="email"
                                                    placeholder="Enter your email"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('email', { required: 'Email is required' })}
                                                />
                                                {errors.email && (
                                                    <span className="text-red-500 text-sm">{errors.email.message}</span>
                                                )}
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                                    Mobile Number <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    type="tel"
                                                    placeholder="Enter your mobile number"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('phoneNo', { required: 'Mobile number is required' })}
                                                />
                                                {errors.phoneNo && (
                                                    <span className="text-red-500 text-sm">{errors.phoneNo.message}</span>
                                                )}
                                            </div>
                                        </div>

                                        {/* My Pets Section */}
                                        <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 border border-white/50">
                                            <h2 className="text-lg font-semibold text-gray-800 mb-4">My Pets</h2>
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                {['Cat', 'Dog', 'Bird', 'Exotic', 'All of the above'].map((pet) => (
                                                    <label key={pet} className="flex items-center space-x-2 p-3 bg-white/50 rounded-lg hover:bg-white/70 transition-all cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            value={pet.toLowerCase()}
                                                            {...register('petTypes')}
                                                            className="w-4 h-4 text-[#58b9d0] focus:ring-[#58b9d0] border-gray-300 rounded"
                                                        />
                                                        <span className="text-sm font-medium text-gray-700">{pet}</span>
                                                    </label>
                                                ))}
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
                                                        {...register('postalCode', {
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
                                                {errors.postalCode && (
                                                    <span className="text-red-500 text-sm">{errors.postalCode.message}</span>
                                                )}
                                            </div>

                                            <div className="mb-4">
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                                <input
                                                    type="text"
                                                    placeholder="Enter Address"
                                                    className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                    {...register('street')}
                                                />
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter City"
                                                        className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                        {...register('city', { required: 'City is required' })}
                                                    />
                                                    {errors.city && (
                                                        <span className="text-red-500 text-sm">{errors.city.message}</span>
                                                    )}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter State"
                                                        className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#58b9d0] focus:border-transparent transition-all"
                                                        {...register('state', { required: 'State is required' })}
                                                    />
                                                    {errors.state && (
                                                        <span className="text-red-500 text-sm">{errors.state.message}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Register Button */}
                                        <button
                                            type="submit"
                                            className="w-full bg-gradient-to-r from-[#58b9d0] to-[#ff59d8] text-white font-semibold py-4 px-6 rounded-2xl hover:scale-105 hover:shadow-xl transition-all duration-300"
                                        >
                                            Register
                                        </button>
                                    </form>

                                    {/* Error Display */}
                                    {error && error.length > 0 && (
                                        <div className="mt-4 space-y-2">
                                            {error.map((err, index) => (
                                                <div key={index} className="text-center text-red-600 bg-red-50 p-2 rounded-lg">
                                                    {err?.message}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right Image */}
                            <div className="hidden lg:block lg:w-1/2 relative">
                                <img src={LoginImg} alt="Pet Parent Registration" className="w-full h-full object-cover" />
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
    }

    // Default registration modal for other types
    return (
        <>
            <Modal
                size="5xl"
                show={openRegistrationModal}
                onClose={() => setOpenRegistrationModal(false)}
            >
                <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                    &nbsp;
                </Modal.Header>
                <Modal.Body>
                    <div className="my-0 lg:my-0 px-0 lg:mx-0 flex justify-center items-center">
                        <div className="w-full my-0 mx-auto">
                            <div className="lg:flex py-8 lg:py-0">
                                <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">
                                    <div className="w-full lg:w-full relative">
                                        <div className="absolute left-0 top-2">
                                            <button
                                                onClick={handleBackClick}
                                                className="text-[#ff59d8] text-2xl bg-white hover:bg-black rounded-full p-1"
                                            >
                                                <IoArrowBackOutline />
                                            </button>
                                        </div>
                                        <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-12">
                                            Register
                                        </h1>
                                        <div>
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                <div className="flex gap-4">
                                                    <div className="mb-4 w-6/12">
                                                        <input
                                                            type="text"
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            placeholder="First Name"
                                                            {...register('first_name', {
                                                                required: 'true',
                                                            })}
                                                        />
                                                        {errors.first_name && (
                                                            <span className="text-red-500">
                                                                First Name is required
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="mb-4 w-6/12">
                                                        <input
                                                            placeholder="Last Name"
                                                            type="text"
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            {...register('last_name', {
                                                                required: true,
                                                            })}
                                                        />
                                                        {errors.last_name && (
                                                            <span className="text-red-500">
                                                                Last Name is required
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="mb-4">
                                                    <input
                                                        type="email"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Email"
                                                        {...register('email', { required: true })}
                                                    />
                                                    {errors.email && (
                                                        <span className="text-red-500">
                                                            Email is required
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="mb-4">
                                                    <input
                                                        type="number"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Phone No"
                                                        {...register('phoneNo', { required: true })}
                                                    />
                                                    {errors.phoneNo && (
                                                        <span className="text-red-500">
                                                            Phone no is required
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="mb-4">
                                                    <select
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        {...register('gender', {
                                                            required: true,
                                                        })}
                                                        defaultValue=""
                                                    >
                                                        <option value="" disabled>
                                                            Select Gender
                                                        </option>
                                                        <option value="male">Male</option>
                                                        <option value="female">Female</option>
                                                        <option value="other">Other</option>
                                                    </select>
                                                    {errors.gender && (
                                                        <span className="text-red-500">
                                                            Gender is required
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Street Address"
                                                        {...register('street', { required: true })}
                                                    />
                                                    {errors.street && (
                                                        <span className="text-red-500">
                                                            Street address is required
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="City"
                                                        {...register('city', { required: true })}
                                                    />
                                                    {errors.city && (
                                                        <span className="text-red-500">
                                                            City is required
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="State"
                                                        {...register('state', { required: true })}
                                                    />
                                                    {errors.state && (
                                                        <span className="text-red-500">
                                                            State is required
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="mb-4">
                                                    <input
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Postal Code"
                                                        {...register('postalCode', {
                                                            required: true,
                                                        })}
                                                    />
                                                    {errors.postalCode && (
                                                        <span className="text-red-500">
                                                            Postal code is required
                                                        </span>
                                                    )}
                                                </div>

                                                {type === 'USER' && (
                                                    <>
                                                        <div className="mb-4">
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                                My Pets <span className="text-red-500">*</span>
                                                            </label>
                                                            <div className="flex flex-wrap gap-4">
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="dog"
                                                                        {...register('petTypes', { required: 'Please select at least one pet type' })}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Dog
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="cat"
                                                                        {...register('petTypes', { required: 'Please select at least one pet type' })}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Cat
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="bird"
                                                                        {...register('petTypes', { required: 'Please select at least one pet type' })}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Bird
                                                                    </label>
                                                                </div>
                                                            </div>
                                                            {errors.petTypes && (
                                                                <span className="text-red-500 text-sm">
                                                                    {errors.petTypes.message}
                                                                </span>
                                                            )}
                                                        </div>

                                                        <div className="mb-4">
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                                Interested Services
                                                            </label>
                                                            <div className="grid grid-cols-2 gap-2">
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="veterinary"
                                                                        {...register('interestedServices')}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Veterinary
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="grooming"
                                                                        {...register('interestedServices')}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Grooming
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="training"
                                                                        {...register('interestedServices')}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Training
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="boarding"
                                                                        {...register('interestedServices')}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Boarding
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="walking"
                                                                        {...register('interestedServices')}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Walking
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        value="sitting"
                                                                        {...register('interestedServices')}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Pet Sitting
                                                                    </label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                )}
                                                {type === 'WARRIOR' && (
                                                    <>
                                                        <div className="mb-4">
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                                Pet Warrior Services You Undertake
                                                            </label>
                                                            <div className="flex flex-wrap gap-4">
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        {...register(
                                                                            'petWarrior.feeding'
                                                                        )}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Feeding
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        {...register(
                                                                            'petWarrior.rescue'
                                                                        )}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Rescue
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        {...register(
                                                                            'petWarrior.sterilization'
                                                                        )}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Sterilization/Vaccination
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <input
                                                                        type="checkbox"
                                                                        {...register(
                                                                            'petWarrior.homeCare'
                                                                        )}
                                                                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                                                                    />
                                                                    <label className="ml-2 block text-sm text-gray-900">
                                                                        Home Care
                                                                    </label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="mb-4">
                                                            <select
                                                                {...register('serviceableArea', {
                                                                    required: true,
                                                                })}
                                                                className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                            >
                                                                <option value="">
                                                                    Select Serviceable Area
                                                                </option>
                                                                <option value="3km">3 km</option>
                                                                <option value="5km">5 km</option>
                                                                <option value="10km">10 km</option>
                                                            </select>
                                                            {errors.serviceableArea && (
                                                                <p className="text-red-500">
                                                                    Serviceable Area is required
                                                                </p>
                                                            )}
                                                        </div>
                                                    </>
                                                )}
                                                <button className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center">
                                                    Register
                                                </button>
                                            </form>
                                            {error && (
                                                <>
                                                    {error?.data?.map((err) => {
                                                        return (
                                                            <>
                                                                <div className="text-center mt-5 text-red-600">
                                                                    {err?.message}
                                                                </div>
                                                            </>
                                                        );
                                                    })}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="w-6/12 bg-cover hidden lg:block">
                                    <img src={LoginImg} alt="LoginImg" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
};
export default RegisterModal;

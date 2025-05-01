import React, { useState, useEffect, useRef } from 'react';
import { Modal } from 'flowbite-react';
import { IoArrowBackOutline } from 'react-icons/io5';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import LoginImg from '../assets/imagesource/login_img.webp';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';

const WalkingModal = ({ isOpen, setIsOpen, setIsOpenServiceModal, handleSuccess, setIsLoader }) => {
    const [error, setError] = useState([]);
    const [petInfo, setPetInfo] = useState({
        category: '',
        breed: '',
    });

    // Combined form for all fields
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        reset,
        formState: { errors },
    } = useForm();

    // Update pet data
    const updatePetData = (field, value) => {
        setPetInfo((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    // Handle back button click
    const handleBackClick = () => {
        setIsOpen(false);
        if (setIsOpenServiceModal) {
            setIsOpenServiceModal(true);
        }
    };

    // Check if the selected pet type is Bird or Other
    const selectedPetType = petInfo.category ? petInfo.category.toLowerCase() : '';
    const isManualBreedEntry = selectedPetType === 'bird' || selectedPetType === 'other';

    // Final submit with all form data
    const onSubmit = async (data) => {
        // Check if location is selected
        if (!data.exactLocationAddress) {
            // Trigger validation to show error message
            trigger('exactLocationAddress');
            return; // Stop form submission
        }

        if (setIsLoader) setIsLoader(true);

        try {
            // Get location data from localStorage
            const locationData = localStorage.getItem('walkingLocation');
            let lat = 12.213; // Default coordinates
            let lng = 12.3243;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

            // Format the available days
            const availableDays = [
                'monday',
                'tuesday',
                'wednesday',
                'thursday',
                'friday',
                'saturday',
                'sunday',
            ]
                .filter((day) => data[`availableDays_${day}`])
                .join(',');

            // Format the time slots
            const timeSlots = ['morning', 'afternoon', 'evening', 'night']
                .filter((slot) => data[`timeSlot_${slot}`])
                .join(',');

            // Format expertise
            const expertise = ['military', 'police', 'guide', 'therapy', 'obedience']
                .filter((exp) => data[`expertise_${exp}`])
                .join(',');

            // Get breed value based on pet type
            const breedValue = isManualBreedEntry ? data.manualBreed : petInfo.breed;

            // Prepare the request data
            const requestData = {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                address: data.address,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
                exactLocation: data.exactLocationAddress,
                lat: lat,
                lng: lng,
                role: ['walking'],
                // Walking specific fields
                serviceRange: data.serviceRange,
                typesofpet: petInfo.category,
                breed: breedValue,
                groupWalk: data.groupWalk === 'yes',
                availableDays: availableDays,
                availableTimeSlots: timeSlots,
                experience: data.experience || '0',
                expertise: expertise,
            };

            const response = await axios.post(
                'https://ufggygtfm4.execute-api.ap-south-1.amazonaws.com/dev/register',
                requestData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            // Clear all data
            localStorage.removeItem('walkingLocation');
            reset();
            setPetInfo({ category: '', breed: '' });

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            if (handleSuccess) {
                handleSuccess(
                    `Walking service provider registered successfully! Your User ID is ${uid}.`
                );
            }
            setIsOpen(false); // Close modal after successful submission
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            if (setIsLoader) setIsLoader(false);
        }
    };

    return (
        <Modal size="5xl" show={isOpen} onClose={() => setIsOpen(false)}>
            <Modal.Header className="border-0 absolute right-10 top-10 bg-white rounded-lg p-0 pop_title">
                &nbsp;
            </Modal.Header>
            <Modal.Body>
                <div className="my-0 lg:my-0 px-0 sm:px-4 lg:mx-0 flex justify-center items-center">
                    <div className="w-full my-0 mx-auto">
                        <div className="lg:flex py-8 lg:py-0">
                            <div className="w-full lg:w-6/12 lg:pr-10 lg:pl-4 flex justify-center items-center">
                                <div className="w-full lg:w-full relative">
                                    {/* Back button */}
                                    <div className="absolute left-0 top-2">
                                        <button
                                            onClick={handleBackClick}
                                            className="text-[#ff59d8] text-2xl bg-white hover:bg-black rounded-full p-1"
                                        >
                                            <IoArrowBackOutline />
                                        </button>
                                    </div>
                                    <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-6">
                                        Dog Walking
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2 pb-4">
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            <h3 className="text-lg font-medium mb-3">
                                                Personal Information
                                            </h3>

                                            {/* Name fields side by side on larger screens, stacked on mobile */}
                                            <div className="mb-3">
                                                <label
                                                    htmlFor="firstName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    First Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="firstName"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your first name"
                                                    {...register('firstName', {
                                                        required: true,
                                                    })}
                                                />
                                                {errors.firstName && (
                                                    <span className="text-red-500">
                                                            First Name is required
                                                        </span>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="lastName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Last Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="lastName"
                                                    placeholder="Enter your last name"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    {...register('lastName', {
                                                        required: true,
                                                    })}
                                                />
                                                {errors.lastName && (
                                                    <span className="text-red-500">
                                                            Last Name is required
                                                        </span>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="email"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Email
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your email"
                                                    {...register('email')}
                                                />
                                                {errors.email && (
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        Email is required
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="mobile"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Mobile Number{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <div className="flex">
                                                    <select
                                                        disabled
                                                        className="bg-gray-100 border border-[#dfdfdf] border-r-0 text-gray-700 text-sm rounded-l-lg block px-2 py-3 w-20 sm:w-20"
                                                    >
                                                        <option>+91</option>
                                                    </select>
                                                    <input
                                                        id="mobile"
                                                        type="number"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-r-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Enter your mobile number"
                                                        {...register('mobile', {
                                                            required: 'Mobile number is required',
                                                            pattern: {
                                                                value: /^\d{10}$/,
                                                                message:
                                                                    'Please enter a valid 10-digit mobile number',
                                                            },
                                                        })}
                                                    />
                                                </div>
                                                {errors.mobile && (
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        {errors.mobile.message}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-3">
                                                <label
                                                    htmlFor="address"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Address
                                                </label>
                                                <input
                                                    id="address"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your address"
                                                    {...register('address')}
                                                />
                                            </div>

                                            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                                                <div className="mb-3 w-full sm:w-4/12">
                                                    <label
                                                        htmlFor="city"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        City
                                                    </label>
                                                    <input
                                                        id="city"
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="City"
                                                        {...register('city')}
                                                    />
                                                </div>
                                                <div className="mb-3 w-full sm:w-4/12">
                                                    <label
                                                        htmlFor="state"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        State
                                                    </label>
                                                    <input
                                                        id="state"
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="State"
                                                        {...register('state')}
                                                    />
                                                </div>
                                                <div className="mb-3 w-full sm:w-4/12">
                                                    <label
                                                        htmlFor="pincode"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Pincode
                                                    </label>
                                                    <input
                                                        id="pincode"
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Pincode"
                                                        {...register('pincode')}
                                                    />
                                                </div>
                                            </div>

                                            {/* Location selector */}
                                            <div className="mb-5">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Exact Location{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <LocationSelector
                                                    setValue={setValue}
                                                    register={register}
                                                    watch={watch}
                                                    errors={errors}
                                                    trigger={trigger}
                                                    locationType="walkingLocation"
                                                />
                                                {!watch('exactLocationAddress') && (
                                                    <p className="text-orange-500 text-xs mt-2">
                                                        ⚠️ Please select your exact location on the
                                                        map
                                                    </p>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-medium mb-3 mt-6 border-t pt-6">
                                                Walking Service Details
                                            </h3>

                                            {/* Service Range */}
                                            <div className="mb-3">
                                                <label
                                                    htmlFor="serviceRange"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    How much range do you cover?{' '}
                                                </label>
                                                <select
                                                    id="serviceRange"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    {...register('serviceRange', {
                                                        required: 'Service range is required',
                                                    })}
                                                >
                                                    <option value="">Select service range</option>
                                                    <option value="1">1 km</option>
                                                    <option value="2">2 km</option>
                                                    <option value="3">3 km</option>
                                                    <option value="4">4 km</option>
                                                    <option value="5">5 km</option>
                                                    <option value="10">10 km</option>
                                                </select>
                                                {errors.serviceRange && (
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        {errors.serviceRange.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Group Walk */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Available for Group Walking
                                                </label>
                                                <div className="flex gap-4">
                                                    <label className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            value="yes"
                                                            {...register('groupWalk', {
                                                                required: 'Please select an option',
                                                            })}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-sm text-gray-700">
                                                            Yes
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            value="no"
                                                            {...register('groupWalk', {
                                                                required: 'Please select an option',
                                                            })}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-sm text-gray-700">
                                                            No
                                                        </span>
                                                    </label>
                                                </div>
                                                {errors.groupWalk && (
                                                    <span className="text-red-500 text-xs mt-1 block">
                                                        {errors.groupWalk.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Available Days */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Available Days
                                                </label>
                                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('availableDays_monday')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Monday
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('availableDays_tuesday')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Tuesday
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('availableDays_wednesday')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Wednesday
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('availableDays_thursday')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Thursday
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('availableDays_friday')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Friday
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('availableDays_saturday')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Saturday
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('availableDays_sunday')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Sunday
                                                        </span>
                                                    </label>
                                                </div>
                                            </div>

                                            {/* Available Time Slots */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Available Time Slots
                                                </label>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('timeSlot_morning')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Morning (6am - 12pm)
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('timeSlot_afternoon')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Afternoon (12pm - 4pm)
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('timeSlot_evening')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Evening (4pm - 8pm)
                                                        </span>
                                                    </label>
                                                    <label className="flex items-center text-sm">
                                                        <input
                                                            type="checkbox"
                                                            {...register('timeSlot_night')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <span className="ml-2 text-gray-700">
                                                            Night (8pm - 10pm)
                                                        </span>
                                                    </label>
                                                </div>
                                            </div>

                                            {/* Experience */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="experience"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Experience with Pets (Years)
                                                </label>
                                                <input
                                                    id="experience"
                                                    type="number"
                                                    placeholder="Years of Experience"
                                                    {...register('experience')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                            </div>

                                            {/* Expertise - Military, Police, etc. */}
                                            <div className="mb-6">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Special Expertise (if any)
                                                </label>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="expertise_military"
                                                            {...register('expertise_military')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="expertise_military"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Military Dogs
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="expertise_police"
                                                            {...register('expertise_police')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="expertise_police"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Police Dogs
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="expertise_guide"
                                                            {...register('expertise_guide')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="expertise_guide"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Guide Dogs
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="expertise_therapy"
                                                            {...register('expertise_therapy')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="expertise_therapy"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Therapy Dogs
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="expertise_obedience"
                                                            {...register('expertise_obedience')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="expertise_obedience"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Obedience Trained
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Register button */}
                                            <div className="flex justify-center mt-6 mb-2">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-medium hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-md sm:text-lg px-8 py-2.5 w-full text-center"
                                                >
                                                    Register
                                                </button>
                                            </div>

                                            {error && (
                                                <>
                                                    {error?.data?.map((err, index) => (
                                                        <div
                                                            className="text-center mt-5 text-red-600"
                                                            key={index}
                                                        >
                                                            {err?.message}
                                                        </div>
                                                    ))}
                                                </>
                                            )}
                                        </form>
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
    );
};

export default WalkingModal;

import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { toast } from 'react-toastify';

const SittingModal = ({ isOpen, setIsOpen, setIsOpenServiceModal, handleSuccess, setIsLoader }) => {
    const [error, setError] = useState([]);

    // Combined form for all fields
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            dobDay: '',
            dobMonth: '',
            dobYear: '',
            dob: '',
        },
    });

    // Watch the 'hostPet' field to conditionally show/hide home facility options
    const hostPet = watch('hostPet');

    const calculateAge = (dob) => {
        const birthDate = new Date(dob);
        const today = new Date();
        return today.getFullYear() - birthDate.getFullYear();
    };

    // Function to validate the age
    const validateAge = (dob) => {
        const birthDate = new Date(dob);
        const today = new Date();

        if (!dob) {
            return null;
        }
        // First check: reject future dates
        if (birthDate > today) {
            return 'Date cannot be in the future';
        }

        // Second check: validate age range
        const age = calculateAge(dob);
        return age <= 100 || 'Age must not exceed 100 years.';
    };

    // Combined submit handler for all form data
    const onSubmit = async (data) => {
        // Check if location is selected
        if (!data.exactLocationAddress) {
            // Show error and prevent form submission
            trigger('exactLocationAddress');
            return;
        }

        // Get location data from localStorage
        const locationData = localStorage.getItem('sittingLocation');
        let lat = 12.213; // Default coordinates
        let lng = 12.3243;

        if (locationData) {
            const parsedData = JSON.parse(locationData);
            lat = parsedData.lat;
            lng = parsedData.lng;
        }

        // Calculate DOB from day, month, year
        const dobDay = data.dobDay;
        const dobMonth = data.dobMonth;
        const dobYear = data.dobYear;
        const dob = dobDay && dobMonth && dobYear ? `${dobYear}-${dobMonth}-${dobDay}` : '';

        if (setIsLoader) setIsLoader(true);
        try {
            // Format pet types as comma-separated values
            const petTypes = [];
            if (data.petTypes_dog) petTypes.push('dog');
            if (data.petTypes_cat) petTypes.push('cat');
            if (data.petTypes_bird) petTypes.push('bird');
            if (data.petTypes_other) petTypes.push('other');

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
                .filter((day) => data[`availableDay_${day}`])
                .join(',');

            // Format the time slots
            const timeSlots = ['morning', 'afternoon', 'evening', 'night']
                .filter((slot) => data[`timeSlot_${slot}`])
                .join(',');

            // Format home facilities
            const homeFacilities = [];
            if (data.facility_ac) homeFacilities.push('ac');
            if (data.facility_playingArea) homeFacilities.push('playingArea');
            if (data.facility_bath) homeFacilities.push('bath');
            if (data.facility_food) homeFacilities.push('food');

            // Combine all data for submission
            const requestData = {
                // User data
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                gender: data.gender,
                dob: dob,
                address: data.address,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
                exactLocation: data.exactLocationAddress,
                lat: lat,
                lng: lng,
                role: ['sitting'],

                // Sitting specific fields
                serviceRange: data.serviceRange || '10 km',
                typesOfPet: petTypes.length > 0 ? petTypes.join(',') : 'dog,cat', // Default to dog,cat if none selected
                availableDays: availableDays,
                availableTimeSlots: timeSlots,

                // Additional fields
                experience: data.experience || '0',
                homeVisit: data.homeVisit === 'yes',
                hostPet: data.hostPet === 'yes',
                doctorFacility: data.doctorFacility || false,
                providesTransport: data.providesTransport === 'yes',

                // Home facilities if hosting is available
                homeFacilities: homeFacilities.length > 0 ? homeFacilities.join(',') : '',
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

            // Clean all data
            localStorage.removeItem('sittingLocation');
            reset();

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            if (handleSuccess) {
                handleSuccess(
                    `Pet sitting service provider registered successfully! Your User ID is ${uid}.`
                );
            }
            setIsOpen(false);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            if (setIsLoader) setIsLoader(false);
        }
    };

    const handleBackClick = () => {
        setIsOpen(false);
        if (setIsOpenServiceModal) {
            setIsOpenServiceModal(true);
        }
    };

    return (
        <Modal size="5xl" show={isOpen} onClose={() => setIsOpen(false)}>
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
                                    <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-8">
                                        Pet Sitter
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2">
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            {/* Personal Information Section */}
                                            <h3 className="text-lg font-medium mb-3">
                                                Personal Information
                                            </h3>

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

                                            <div className="mb-4">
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
                                                    <span className="text-red-500">
                                                        Email is required
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-4">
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
                                                        className="bg-gray-100 border border-[#dfdfdf] border-r-0 text-gray-700 text-sm rounded-l-lg block px-3 py-3 w-20"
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
                                                    <span className="text-red-500">
                                                        {errors.mobile.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Location Details Section */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Location Details
                                            </h3>

                                            {/* Location Selector Component */}
                                            <LocationSelector
                                                setValue={setValue}
                                                register={register}
                                                watch={watch}
                                                errors={errors}
                                                trigger={trigger}
                                                storageKey="sittingLocation" // Custom storage key for Sitting
                                            />
                                            {!watch('exactLocationAddress') && (
                                                <p className="text-orange-500 text-sm mb-2">
                                                    ⚠️ Please select your exact location on the map
                                                    before continuing
                                                </p>
                                            )}

                                            {/* Sitting Service Details Section */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Sitting Service Details
                                            </h3>

                                            {/* Service Range */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="serviceRange"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Service Range
                                                </label>
                                                <select
                                                    id="serviceRange"
                                                    {...register('serviceRange')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    defaultValue="10 km"
                                                >
                                                    <option value="1 km">1 km</option>
                                                    <option value="2 km">2 km</option>
                                                    <option value="5 km">5 km</option>
                                                    <option value="10 km">10 km</option>
                                                </select>
                                                {errors.serviceRange && (
                                                    <p className="text-red-500">
                                                        Service range is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Types of Pet */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Types of Pet You Can Sit
                                                </label>
                                                <div className="flex flex-wrap gap-4">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="pet_dog"
                                                            {...register('petTypes_dog')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            defaultChecked={true}
                                                        />
                                                        <label
                                                            htmlFor="pet_dog"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Dogs
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="pet_cat"
                                                            {...register('petTypes_cat')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            defaultChecked={true}
                                                        />
                                                        <label
                                                            htmlFor="pet_cat"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Cats
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="pet_bird"
                                                            {...register('petTypes_bird')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="pet_bird"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Birds
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="pet_other"
                                                            {...register('petTypes_other')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="pet_other"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Other Small Pets
                                                        </label>
                                                    </div>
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

                                            {/* Home Visit */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="homeVisit"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Can you visit pet owner's home?
                                                </label>
                                                <select
                                                    id="homeVisit"
                                                    {...register('homeVisit')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Option</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                            </div>

                                            {/* Host Pet */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="hostPet"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Can you host pets at your home?
                                                </label>
                                                <select
                                                    id="hostPet"
                                                    {...register('hostPet')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Option</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                            </div>

                                            {/* Home facilities - show only if hostPet is "yes" */}
                                            {hostPet === 'yes' && (
                                                <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                                    <label className="block mb-3 text-sm font-medium text-[#333333]">
                                                        Home Facilities Available
                                                    </label>
                                                    <div className="grid grid-cols-2 gap-3">
                                                        <div className="flex items-center">
                                                            <input
                                                                type="checkbox"
                                                                id="facility_ac"
                                                                {...register('facility_ac')}
                                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            />
                                                            <label
                                                                htmlFor="facility_ac"
                                                                className="ml-2 text-sm text-gray-700"
                                                            >
                                                                AC Available
                                                            </label>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <input
                                                                type="checkbox"
                                                                id="facility_playingArea"
                                                                {...register(
                                                                    'facility_playingArea'
                                                                )}
                                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            />
                                                            <label
                                                                htmlFor="facility_playingArea"
                                                                className="ml-2 text-sm text-gray-700"
                                                            >
                                                                Playing Area
                                                            </label>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <input
                                                                type="checkbox"
                                                                id="facility_bath"
                                                                {...register('facility_bath')}
                                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            />
                                                            <label
                                                                htmlFor="facility_bath"
                                                                className="ml-2 text-sm text-gray-700"
                                                            >
                                                                Bath Facility/Pool
                                                            </label>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <input
                                                                type="checkbox"
                                                                id="facility_food"
                                                                {...register('facility_food')}
                                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            />
                                                            <label
                                                                htmlFor="facility_food"
                                                                className="ml-2 text-sm text-gray-700"
                                                            >
                                                                Food Provided
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Doctor Facility */}
                                            <div className="mb-4">
                                                <div className="flex items-center">
                                                    <input
                                                        type="checkbox"
                                                        id="doctorFacility"
                                                        {...register('doctorFacility')}
                                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                    />
                                                    <label
                                                        htmlFor="doctorFacility"
                                                        className="ml-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Doctor Facility Available
                                                    </label>
                                                </div>
                                            </div>

                                            {/* Transport */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="providesTransport"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Do you provide transportation for pets?
                                                </label>
                                                <select
                                                    id="providesTransport"
                                                    {...register('providesTransport')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Option</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                            </div>

                                            {/* Available Days */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Available Days
                                                </label>
                                                <div className="flex flex-wrap gap-2">
                                                    {[
                                                        'Monday',
                                                        'Tuesday',
                                                        'Wednesday',
                                                        'Thursday',
                                                        'Friday',
                                                        'Saturday',
                                                        'Sunday',
                                                    ].map((day) => (
                                                        <div
                                                            key={day}
                                                            className="flex items-center"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                id={`day-${day.toLowerCase()}`}
                                                                {...register(
                                                                    `availableDay_${day.toLowerCase()}`
                                                                )}
                                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                            />
                                                            <label
                                                                htmlFor={`day-${day.toLowerCase()}`}
                                                                className="ml-2 text-sm text-gray-700"
                                                            >
                                                                {day}
                                                            </label>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Available Time Slots */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Available Time Slots
                                                </label>
                                                <div className="flex flex-col space-y-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="timeSlot_morning"
                                                            {...register('timeSlot_morning')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="timeSlot_morning"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Morning (6 AM - 10 AM)
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="timeSlot_afternoon"
                                                            {...register('timeSlot_afternoon')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="timeSlot_afternoon"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Afternoon (10 AM - 2 PM)
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="timeSlot_evening"
                                                            {...register('timeSlot_evening')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="timeSlot_evening"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Evening (2 PM - 6 PM)
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="timeSlot_night"
                                                            {...register('timeSlot_night')}
                                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                        />
                                                        <label
                                                            htmlFor="timeSlot_night"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Night (6 PM - 10 PM)
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Submit Button */}
                                            <div className="mt-6">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center"
                                                >
                                                    Register
                                                </button>
                                            </div>
                                        </form>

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

export default SittingModal;

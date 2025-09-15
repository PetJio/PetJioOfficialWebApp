import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { showRegistrationSuccessToast, showErrorToast } from '../utils/toast.js';

const BoardingModal = ({
    isOpen,
    setIsOpen,
    setIsOpenServiceModal,
    handleSuccess,
    setIsLoader,
}) => {
    const [error, setError] = useState([]);

    // Unified form
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        formState: { errors },
        reset,
    } = useForm({
        defaultValues: {
            dobDay: '',
            dobMonth: '',
            dobYear: '',
            dob: '',
        },
    });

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

    // Final submit with all data combined
    const onSubmit = async (data) => {
        if (setIsLoader) setIsLoader(true);
        try {
            // Check if location is selected
            if (!data.exactLocationAddress) {
                // Show error and prevent form submission
                trigger('exactLocationAddress'); // Trigger validation to show error message
                if (setIsLoader) setIsLoader(false);
                return; // Stop form submission
            }

            // Get location data from localStorage
            const locationData = localStorage.getItem('boardingLocation');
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

            // Prepare request data
            const requestData = {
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

                role: ['boarding'],

                // Boarding service data
                serviceFor: data.serviceFor,
                haveSeparateServiceForBoth: data.haveSeparateServiceForBoth === 'yes',
                maxCapacity: parseInt(data.maxCapacity || 0),
                workArea: data.workArea,
                ac: data.ac === 'yes',
                peopleWorking: parseInt(data.peopleWorking || 0),
                foodType: data.foodType,
                walk: data.walk,
                duration: data.duration,
                regularBrushing: data.regularBrushing === 'yes',
                dischargeGrooming: data.dischargeGrooming === 'yes',

                // Additional boarding data
                separatePlaceForDifferentCategories:
                    data.separatePlaceForDifferentCategories === 'yes',
                cleanCount: parseInt(data.cleanCount || 0),
                cleaningAgent: parseInt(data.cleaningAgent || 0),
                regularTickTreatment: data.regularTickTreatment === 'yes',
                walkTime: data.walkTime,
                playTime: data.playTime,
                playZone: data.playZone === 'yes',
                swimmingPool: data.swimmingPool === 'yes',
                onsiteDoctor: data.onsiteDoctor === 'yes',
                pickDrop: data.pickDrop === 'yes',
                dropRange: data.dropRange,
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

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            // Clear localStorage
            localStorage.removeItem('boardingLocation');

            // Reset form
            reset && reset();

            // Show custom success toast
            showRegistrationSuccessToast('Boarding service provider', uid);

            if (handleSuccess) {
                handleSuccess(
                    `Boarding service provider registered successfully! Your User ID is ${uid}.`
                );
            }
            setIsOpen(false);
        } catch (error) {
            showErrorToast(error.response?.data?.message || 'Something went wrong. Please try again.');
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
                                        Boarding
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2">
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            {/* SECTION 1: Personal Information */}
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

                                            {/* SECTION 2: Location Details */}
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
                                                storageKey="boardingLocation"
                                            />
                                            {!watch('exactLocationAddress') && (
                                                <p className="text-orange-500 text-sm mb-2">
                                                    ⚠️ Please select your exact location on the map
                                                    before continuing
                                                </p>
                                            )}

                                            {/* SECTION 3: Boarding Service Details */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Boarding Service Details
                                            </h3>

                                            {/* Service For */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="serviceFor"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Service For
                                                </label>
                                                <select
                                                    id="serviceFor"
                                                    {...register('serviceFor')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Service Type</option>
                                                    <option value="dog">Dogs Only</option>
                                                    <option value="cat">Cats Only</option>
                                                    <option value="both">Both Dogs & Cats</option>
                                                </select>
                                                {errors.serviceFor && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Separate Service for Both */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="haveSeparateServiceForBoth"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Have Separate Services for Dogs & Cats?
                                                </label>
                                                <select
                                                    id="haveSeparateServiceForBoth"
                                                    {...register('haveSeparateServiceForBoth')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.haveSeparateServiceForBoth && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Maximum Capacity */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="maxCapacity"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Maximum Pet Capacity
                                                </label>
                                                <input
                                                    id="maxCapacity"
                                                    type="number"
                                                    placeholder="Enter maximum number of pets"
                                                    {...register('maxCapacity')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.maxCapacity && (
                                                    <p className="text-red-500">
                                                        Valid capacity is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Work Area */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="workArea"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Work Area
                                                </label>
                                                <input
                                                    id="workArea"
                                                    type="text"
                                                    placeholder="Work Area (e.g., 750 sq feet)"
                                                    {...register('workArea')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.workArea && (
                                                    <p className="text-red-500">
                                                        Work area is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* AC/Non-AC */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="ac"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    AC Available?
                                                </label>
                                                <select
                                                    id="ac"
                                                    {...register('ac')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.ac && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* People Working */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="peopleWorking"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Number of People Working
                                                </label>
                                                <input
                                                    id="peopleWorking"
                                                    type="number"
                                                    placeholder="Number of staff members"
                                                    {...register('peopleWorking')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.peopleWorking && (
                                                    <p className="text-red-500">
                                                        Valid number is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Food Type */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="foodType"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Food Type
                                                </label>
                                                <select
                                                    id="foodType"
                                                    {...register('foodType')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Food Type</option>
                                                    <option value="commercial">
                                                        Commercial Food
                                                    </option>
                                                    <option value="homemade">
                                                        Home Cooked Food
                                                    </option>
                                                    <option value="both">
                                                        Both Options Available
                                                    </option>
                                                </select>
                                                {errors.foodType && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Walk */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="walk"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Walk Schedule
                                                </label>
                                                <select
                                                    id="walk"
                                                    {...register('walk')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Walk Schedule</option>
                                                    <option value="morning">Morning Only</option>
                                                    <option value="evening">Evening Only</option>
                                                    <option value="morning_evening">
                                                        Morning and Evening
                                                    </option>
                                                    <option value="thrice">
                                                        Three times a day
                                                    </option>
                                                    <option value="custom">Custom Schedule</option>
                                                </select>
                                                {errors.walk && (
                                                    <p className="text-red-500">
                                                        Walk schedule is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Duration */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="duration"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Duration
                                                </label>
                                                <select
                                                    id="duration"
                                                    {...register('duration')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Duration</option>
                                                    <option value="30min">30 minutes</option>
                                                    <option value="1hour">1 hour</option>
                                                    <option value="2hours">2 hours</option>
                                                    <option value="3hours">3 hours</option>
                                                    <option value="4+hours">4+ hours</option>
                                                </select>
                                                {errors.duration && (
                                                    <p className="text-red-500">
                                                        Duration is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Regular Brushing */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="regularBrushing"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Regular Brushing?
                                                </label>
                                                <select
                                                    id="regularBrushing"
                                                    {...register('regularBrushing')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.regularBrushing && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Discharge Grooming */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="dischargeGrooming"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Discharge Grooming?
                                                </label>
                                                <select
                                                    id="dischargeGrooming"
                                                    {...register('dischargeGrooming')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.dischargeGrooming && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* SECTION 4: Additional Boarding Details */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Additional Boarding Details
                                            </h3>

                                            {/* Separate Place for Different Categories */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="separatePlaceForDifferentCategories"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Separate Places for Different Pet Categories?
                                                </label>
                                                <select
                                                    id="separatePlaceForDifferentCategories"
                                                    {...register(
                                                        'separatePlaceForDifferentCategories'
                                                    )}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.separatePlaceForDifferentCategories && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Clean Count */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="cleanCount"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Clean Count per Day
                                                </label>
                                                <input
                                                    id="cleanCount"
                                                    type="number"
                                                    placeholder="Number of cleanings per day"
                                                    {...register('cleanCount')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.cleanCount && (
                                                    <p className="text-red-500">
                                                        Valid count is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Cleaning Agent */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="cleaningAgent"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Number of Cleaning Agents Used
                                                </label>
                                                <input
                                                    id="cleaningAgent"
                                                    type="number"
                                                    placeholder="Number of cleaning products used"
                                                    {...register('cleaningAgent')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.cleaningAgent && (
                                                    <p className="text-red-500">
                                                        Valid number is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Regular Tick Treatment */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="regularTickTreatment"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Regular Tick Treatment?
                                                </label>
                                                <select
                                                    id="regularTickTreatment"
                                                    {...register('regularTickTreatment')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.regularTickTreatment && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Walk Time */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="walkTime"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Walk Times
                                                </label>
                                                <select
                                                    id="walkTime"
                                                    {...register('walkTime')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Walk Times</option>
                                                    <option value="6am">
                                                        Early Morning (6 AM)
                                                    </option>
                                                    <option value="9am">Morning (9 AM)</option>
                                                    <option value="12pm">Noon (12 PM)</option>
                                                    <option value="4pm">Afternoon (4 PM)</option>
                                                    <option value="6pm">Evening (6 PM)</option>
                                                    <option value="6am_6pm">
                                                        Morning & Evening (6 AM, 6 PM)
                                                    </option>
                                                    <option value="9am_4pm">
                                                        Morning & Afternoon (9 AM, 4 PM)
                                                    </option>
                                                    <option value="6am_12pm_6pm">
                                                        Three Times (6 AM, 12 PM, 6 PM)
                                                    </option>
                                                </select>
                                                {errors.walkTime && (
                                                    <p className="text-red-500">
                                                        Walk times are required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Play Time */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="playTime"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Play Time
                                                </label>
                                                <select
                                                    id="playTime"
                                                    {...register('playTime')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Play Time</option>
                                                    <option value="30min">30 minutes</option>
                                                    <option value="1hour">1 hour</option>
                                                    <option value="2hours">2 hours</option>
                                                    <option value="3hours">3 hours</option>
                                                    <option value="4+hours">4+ hours</option>
                                                </select>
                                                {errors.playTime && (
                                                    <p className="text-red-500">
                                                        Play time is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Play Zone */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="playZone"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Play Zone Available?
                                                </label>
                                                <select
                                                    id="playZone"
                                                    {...register('playZone')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.playZone && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Swimming Pool */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="swimmingPool"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Swimming Pool Available?
                                                </label>
                                                <select
                                                    id="swimmingPool"
                                                    {...register('swimmingPool')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.swimmingPool && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Onsite Doctor */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="onsiteDoctor"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Onsite Doctor Available?
                                                </label>
                                                <select
                                                    id="onsiteDoctor"
                                                    {...register('onsiteDoctor')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.onsiteDoctor && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Pick/Drop Service */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="pickDrop"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Pick/Drop Service?
                                                </label>
                                                <select
                                                    id="pickDrop"
                                                    {...register('pickDrop')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="yes">Yes</option>
                                                    <option value="no">No</option>
                                                </select>
                                                {errors.pickDrop && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Drop Range - as Select Box */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="dropRange"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Drop Range
                                                </label>
                                                <select
                                                    id="dropRange"
                                                    {...register('dropRange')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Drop Range</option>
                                                    <option value="1km">1 km</option>
                                                    <option value="3km">3 km</option>
                                                    <option value="5km">5 km</option>
                                                    <option value="10km">10 km</option>
                                                </select>
                                                {errors.dropRange && (
                                                    <p className="text-red-500">
                                                        Drop range is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Warning for location */}
                                            <div className="mt-6">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-medium hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center"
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

export default BoardingModal;

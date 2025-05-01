import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { toast } from 'react-toastify';

const TrainingModal = ({
    isOpen,
    setIsOpen,
    handleSuccess,
    setIsLoader,
    setIsOpenServiceModal,
}) => {
    const [error, setError] = useState([]);

    // Current date/time and user for tracking
    const currentDateTime = '2025-04-26 21:17:02';
    const currentUser = 'apurba2001';

    // Single form for all fields
    const {
        register,
        handleSubmit,
        watch,
        control,
        setValue,
        trigger,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            trainerType: 'freelancer',
            trainingType: '',
            homeTraining: false,
            trainingSchool: false,
        },
    });

    // Watch fields for conditional rendering
    const trainerType = useWatch({
        control,
        name: 'trainerType',
    });

    const trainingSchool = useWatch({
        control,
        name: 'trainingSchool',
    });

    const handleBackClick = () => {
        setIsOpen(false);
        if (setIsOpenServiceModal) {
            setIsOpenServiceModal(true);
        }
    };

    // Handle form submission
    const onSubmit = async (data) => {
        // Check if location is selected
        if (!data.exactLocationAddress) {
            // Show error and prevent form submission
            trigger('exactLocationAddress');
            return;
        }

        if (setIsLoader) setIsLoader(true);

        try {
            // Get location data from localStorage
            const locationData = localStorage.getItem('trainingLocation');
            let lat = 12.213; // Default coordinates
            let lng = 12.3243;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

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
                trainingType: data.trainingType || 'basicObedience',
                homeTraining: data.homeTraining || false,
                trainingSchool: data.trainingSchool || false,
                trainingCenterName: data.trainingCenterName || '',
                trainerType: data.trainerType || 'freelancer',
                role: ['training'],

                // Add metadata
                createdAt: currentDateTime,
                createdBy: currentUser,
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

            // Clear location data
            localStorage.removeItem('trainingLocation');
            reset();

            if (handleSuccess) {
                handleSuccess(
                    `Training service provider registered successfully! Your User ID is ${uid}.`
                );
            }
            setIsOpen(false);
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
                                    <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-6">
                                        Trainer
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2 pb-4">
                                        <form onSubmit={handleSubmit(onSubmit)}>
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
                                                        {errors.email.message}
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
                                                        className="bg-gray-100 border border-[#dfdfdf] border-r-0 text-gray-700 text-sm rounded-l-lg block px-2 py-3 w-16 sm:w-20"
                                                    >
                                                        <option>+91</option>
                                                    </select>
                                                    <input
                                                        id="mobile"
                                                        type="number"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-r-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Enter mobile number"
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
                                                    placeholder="Enter address"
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
                                                    locationType="trainingLocation"
                                                />
                                                {!watch('exactLocationAddress') && (
                                                    <p className="text-orange-500 text-xs mt-2">
                                                        ⚠️ Please select your exact location on the
                                                        map
                                                    </p>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-medium mb-3 mt-6 border-t pt-6">
                                                Training Information
                                            </h3>

                                            {/* Trainer Type */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="trainerType"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Trainer Type
                                                </label>
                                                <div className="flex flex-col gap-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            id="school"
                                                            type="radio"
                                                            value="school"
                                                            {...register('trainerType')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="school"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            I have a training school
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            id="freelancer"
                                                            type="radio"
                                                            value="freelancer"
                                                            {...register('trainerType')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="freelancer"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            I am a freelancer
                                                        </label>
                                                    </div>
                                                </div>
                                                {errors.trainerType && (
                                                    <p className="text-red-500 text-xs mt-1">
                                                        Please select your trainer type
                                                    </p>
                                                )}
                                            </div>

                                            {/* Training Type */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="trainingType"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Training Type
                                                </label>
                                                <select
                                                    id="trainingType"
                                                    {...register('trainingType')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">Select Training Type</option>
                                                    <option value="boardTraining">
                                                        Board & Train
                                                    </option>
                                                    <option value="basicObedience">
                                                        Basic Obedience
                                                    </option>
                                                    <option value="specializedTraining">
                                                        Specialized Training
                                                    </option>
                                                    <option value="behavioralCorrection">
                                                        Behavioral Correction
                                                    </option>
                                                    <option value="all">All of the above</option>
                                                </select>
                                                {errors.trainingType && (
                                                    <p className="text-red-500 text-xs mt-1">
                                                        Training type is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Training Options */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Training Options:
                                                </label>
                                                <div className="flex flex-col gap-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            id="homeTraining"
                                                            type="checkbox"
                                                            {...register('homeTraining')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="homeTraining"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            Home Training
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            id="trainingSchool"
                                                            type="checkbox"
                                                            {...register('trainingSchool')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="trainingSchool"
                                                            className="ml-2 text-sm font-medium text-gray-700"
                                                        >
                                                            Training School
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Training Center Name - show only if trainer type is school or training school is checked */}
                                            {(trainerType === 'school' || trainingSchool) && (
                                                <div className="mb-4">
                                                    <label
                                                        htmlFor="trainingCenterName"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Training Center Name
                                                    </label>
                                                    <input
                                                        id="trainingCenterName"
                                                        type="text"
                                                        placeholder="Enter training center name"
                                                        {...register('trainingCenterName')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    />
                                                    {errors.trainingCenterName && (
                                                        <p className="text-red-500 text-xs mt-1">
                                                            Training center name is required
                                                        </p>
                                                    )}
                                                </div>
                                            )}

                                            {/* Register button */}
                                            <div className="flex justify-center mt-8 mb-2">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-medium hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-md sm:text-lg px-8 py-2.5 w-full sm:w-auto text-center"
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

export default TrainingModal;

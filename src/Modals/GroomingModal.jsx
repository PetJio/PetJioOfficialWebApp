import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { showRegistrationSuccessToast, showErrorToast } from '../utils/toast.js';

const GroomingModal = ({
    isOpen,
    setIsOpen,
    handleSuccess,
    setIsLoader,
    setIsOpenServiceModal,
}) => {
    const [error, setError] = useState([]);

    // Form for registration
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        formState: { errors },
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

    // Handle registration submission
    const onSubmit = async (data) => {
        // Check if location is selected
        if (!data.exactLocationAddress) {
            // Show error and prevent form submission
            trigger('exactLocationAddress'); // Trigger validation to show error message
            return; // Stop form submission
        }

        if (setIsLoader) setIsLoader(true);

        try {
            // Get location data from localStorage
            const locationData = localStorage.getItem('groomingLocation');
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

            // Format data for API
            const requestData = {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                mobile: data.mobile,
                gender: data.gender,
                address: data.address,
                city: data.city,
                state: data.state,
                pincode: data.pincode,
                dob: dob,
                role: ['grooming'],
                workStatus: data.workStatus,
                parlourName: data.parlourName,
                parlourAdd: data.parlourAdd,
                exactLocation: data.exactLocationAddress,
                lat: lat,
                lng: lng,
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
            localStorage.removeItem('groomingLocation');

            // Show custom success toast
            showRegistrationSuccessToast('Grooming service provider', uid);

            if (handleSuccess) {
                handleSuccess(
                    `Grooming service provider registered successfully! Your User ID is ${uid}.`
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
                                    <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-12">
                                        Grooming
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2">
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


                                            {/* Professional Information */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Professional Details
                                            </h3>

                                            {/* Current Work Status */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="workStatus"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Current Work Status
                                                </label>
                                                <select
                                                    id="workStatus"
                                                    {...register('workStatus')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">
                                                        Select Current Work Status
                                                    </option>
                                                    <option value="owner">Own Parlour</option>
                                                    <option value="working">Working</option>
                                                </select>
                                                {errors.workStatus && (
                                                    <p className="text-red-500">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>

                                            {/* Parlour Name */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="parlourName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Parlour Name
                                                </label>
                                                <input
                                                    id="parlourName"
                                                    type="text"
                                                    placeholder="Enter parlour name"
                                                    {...register('parlourName')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.parlourName && (
                                                    <p className="text-red-500">
                                                        Parlour Name is required
                                                    </p>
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
                                                storageKey="groomingLocation" // Custom storage key for Grooming
                                            />

                                            <div className="mt-6">
                                                {!watch('exactLocationAddress') && (
                                                    <p className="text-orange-500 text-sm mb-2">
                                                        ⚠️ Please select your exact location on the
                                                        map before submitting
                                                    </p>
                                                )}
                                                <button className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center">
                                                    Register
                                                </button>
                                            </div>
                                        </form>
                                        {error && (
                                            <>
                                                {error?.data?.map((err, index) => (
                                                    <div
                                                        key={index}
                                                        className="text-center mt-5 text-red-600"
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
export default GroomingModal;

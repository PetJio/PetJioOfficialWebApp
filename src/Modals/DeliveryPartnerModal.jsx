import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { toast } from 'react-toastify';

const DeliveryPartnerModal = ({
                                  isOpen,
                                  setIsOpen,
                                  handleSuccess,
                                  setIsLoader,
                                  setIsOpenServiceModal,
                                  onBack,
                              }) => {
    const [error, setError] = useState([]);

    // Current date/time and user for tracking
    const currentDateTime = '2025-04-19 21:56:45';
    const currentUser = 'apurba2001';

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
            vehicleType: '',
        },
    });

    // Watch vehicle type to conditionally show fields
    const vehicleType = watch('vehicleType');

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

    // Handle form submission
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
            const locationData = localStorage.getItem('deliveryLocation');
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

            // Format all data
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
                vehicleType: data.vehicleType || 'bicycle',
                vehicleRegistrationNumber: data.vehicleRegistrationNumber || '',
                drivingLicenseNumber: data.drivingLicenseNumber || '',
                speciallyAbled: data.speciallyAbled || false,
                availability: data.availability || 'fulltime',
                role: ['delivery'],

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

            // Clean all data after submission
            localStorage.removeItem('deliveryLocation');
            reset();

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            if (handleSuccess) {
                handleSuccess(`Delivery Partner registered successfully! Your User ID is ${uid}.`);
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
        if (onBack) onBack();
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
                                    <h1 className="text-center font-medium text-xl lg:text-[22px] leading-[45px] text-black pb-4 lg:pb-6">
                                        Delivery Partner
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
                                                    Mobile Number <span className="text-red-500">*</span>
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
                                                            required:
                                                                'Mobile number is required',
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
                                                storageKey="deliveryLocation" // Custom storage key for Delivery
                                            />
                                            {!watch('exactLocationAddress') && (
                                                <p className="text-orange-500 text-sm mb-2">
                                                    ⚠️ Please select your exact location on
                                                    the map before continuing
                                                </p>
                                            )}

                                            {/* Delivery Vehicle Information Section */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Delivery Vehicle Information
                                            </h3>

                                            {/* Vehicle Type */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="vehicleType"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Vehicle Type <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    id="vehicleType"
                                                    {...register('vehicleType', {
                                                        required:
                                                            'Please select your vehicle type',
                                                    })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="">
                                                        Select Vehicle Type
                                                    </option>
                                                    <option value="bicycle">Bicycle</option>
                                                    <option value="scooter">Scooter</option>
                                                    <option value="bike">Bike</option>
                                                </select>
                                                {errors.vehicleType && (
                                                    <p className="text-red-500">
                                                        {errors.vehicleType.message}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Vehicle Registration Number - Only for bike/scooter */}
                                            {(vehicleType === 'bike' ||
                                                vehicleType === 'scooter') && (
                                                <div className="mb-4">
                                                    <label
                                                        htmlFor="vehicleRegistrationNumber"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Vehicle Registration Number
                                                    </label>
                                                    <input
                                                        id="vehicleRegistrationNumber"
                                                        type="text"
                                                        placeholder="Enter vehicle registration number"
                                                        {...register(
                                                            'vehicleRegistrationNumber',
                                                        )}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    />
                                                    {errors.vehicleRegistrationNumber && (
                                                        <p className="text-red-500">
                                                            {errors.vehicleRegistrationNumber.message}
                                                        </p>
                                                    )}
                                                </div>
                                            )}

                                            {/* Driving License Number - Only for bike/scooter */}
                                            {(vehicleType === 'bike' ||
                                                vehicleType === 'scooter') && (
                                                <div className="mb-4">
                                                    <label
                                                        htmlFor="drivingLicenseNumber"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Driving License Number
                                                    </label>
                                                    <input
                                                        id="drivingLicenseNumber"
                                                        type="text"
                                                        placeholder="Enter driving license number"
                                                        {...register(
                                                            'drivingLicenseNumber',
                                                        )}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    />
                                                    {errors.drivingLicenseNumber && (
                                                        <p className="text-red-500">
                                                            {errors.drivingLicenseNumber.message}
                                                        </p>
                                                    )}
                                                </div>
                                            )}

                                            {/* Specially Abled */}
                                            <div className="mb-4">
                                                <div className="flex items-center">
                                                    <input
                                                        id="speciallyAbled"
                                                        type="checkbox"
                                                        {...register('speciallyAbled')}
                                                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                                                    />
                                                    <label
                                                        htmlFor="speciallyAbled"
                                                        className="ml-2 text-sm font-medium text-gray-700"
                                                    >
                                                        I am a specially abled person
                                                    </label>
                                                </div>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    Let us know if you have any disabilities so
                                                    we can provide better support.
                                                </p>
                                            </div>

                                            {/* Availability */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="availability"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Availability
                                                </label>
                                                <select
                                                    id="availability"
                                                    {...register('availability')}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                >
                                                    <option value="fulltime">Full-time</option>
                                                    <option value="parttime">Part-time</option>
                                                    <option value="weekends">
                                                        Weekends Only
                                                    </option>
                                                </select>
                                            </div>

                                            {/* Submit Button */}
                                            <div className="mt-6">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-Manrope font-medium hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center"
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

export default DeliveryPartnerModal;

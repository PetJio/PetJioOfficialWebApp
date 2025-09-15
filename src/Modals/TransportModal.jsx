import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { showRegistrationSuccessToast, showErrorToast } from '../utils/toast.js';

const TransportModal = ({
    isOpen,
    setIsOpen,
    setIsOpenServiceModal,
    handleSuccess,
    setIsLoader,
}) => {
    const [error, setError] = useState([]);
    const [serviceType, setServiceType] = useState(''); // Track selected service type

    // Combined form using a single useForm instance
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        reset,
        formState: { errors },
    } = useForm();

    // Handle form submission with all data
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
            const locationData = localStorage.getItem('transportLocation');
            let lat = 12.213; // Default coordinates
            let lng = 12.3243;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

            // Format transport modes as comma-separated values
            const transportModes = [];
            if (data.transportMode_train) transportModes.push('train');
            if (data.transportMode_road) transportModes.push('road');
            if (data.transportMode_air) transportModes.push('air');

            // Combine all data for submission
            const requestData = {
                businessName: data.businessName,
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
                role: ['transport'],
                // Transport specific fields
                vehicleType: data.vehicleType,
                transportMode: transportModes.join(','),
                hasAC: data.hasAC === 'yes',
                hasInsurance: data.hasInsurance === 'yes',
                iATA: data.iATA === 'yes',
                transportRange: data.transportRange,
                permitType: data.permitType,
                serviceType: data.serviceType,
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
            localStorage.removeItem('transportLocation');
            reset();

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            // Show custom success toast
            showRegistrationSuccessToast('Transport service provider', uid);

            if (handleSuccess) {
                handleSuccess(
                    `Transport service provider registered successfully! Your User ID is ${uid}.`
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
                                        Transport
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2">
                                        {/* Combined form */}
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            {/* Personal Information Section */}
                                            <h3 className="text-lg font-medium mb-3">
                                                Personal Information
                                            </h3>

                                            <div className="mb-4">
                                                <label
                                                    htmlFor="businessName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Business Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="businessName"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your business name"
                                                    {...register('businessName', {
                                                        required: 'Business Name is required',
                                                    })}
                                                />
                                                {errors.businessName && (
                                                    <span className="text-red-500">
                                                        {errors.businessName.message}
                                                    </span>
                                                )}
                                            </div>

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
                                                    Email <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your email"
                                                    {...register('email', {
                                                        required: 'Email is required',
                                                        pattern: {
                                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                            message: 'Invalid email address',
                                                        },
                                                    })}
                                                />
                                                {errors.email && (
                                                    <span className="text-red-500">
                                                        {errors.email.message}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mb-4">
                                                <label
                                                    htmlFor="mobile"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Mobile <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="mobile"
                                                    type="tel"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your mobile number"
                                                    {...register('mobile', {
                                                        required: 'Mobile number is required',
                                                    })}
                                                />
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
                                                storageKey="transportLocation" // Custom storage key for Transport
                                            />

                                            {!watch('exactLocationAddress') && (
                                                <p className="text-orange-500 text-sm mb-2">
                                                    ⚠️ Please select your exact location on the map
                                                    before continuing
                                                </p>
                                            )}

                                            {/* Transport Service Details Section */}
                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Transport Service Details
                                            </h3>

                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Select Service Type{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    id="serviceType"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    {...register('serviceType', {
                                                        required: 'Service type is required',
                                                    })}
                                                    onChange={(e) => {
                                                        setServiceType(e.target.value);
                                                    }}
                                                >
                                                    <option value="">Select Type</option>
                                                    <option value="intracity">Intracity</option>
                                                    <option value="intercity">Intercity</option>
                                                    <option value="domestic">
                                                        Domestic/National
                                                    </option>
                                                    <option value="international">
                                                        International
                                                    </option>
                                                    <option value="all">All of the above</option>
                                                </select>
                                                {errors.serviceType && (
                                                    <span className="text-red-500">
                                                        {errors.serviceType.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Conditional fields based on service type */}
                                            {serviceType === 'intracity' ||
                                            serviceType === 'intercity' ||
                                            serviceType === 'all' ? (
                                                <div className="mb-4">
                                                    <label
                                                        htmlFor="vehicleRegistration"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Vehicle Registration Number(s) (if multiple,
                                                        use comma to separate)
                                                    </label>
                                                    <input
                                                        id="vehicleRegistration"
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        placeholder="Enter vehicle registration number(s)"
                                                        {...register('vehicleRegistration')}
                                                    />
                                                </div>
                                            ) : null}
                                            {/* Vehicle Type - visible for all service types */}
                                            {(serviceType === 'intracity' ||
                                                serviceType === 'intercity' ||
                                                serviceType === 'all') && (
                                                <div className="mb-4">
                                                    <label
                                                        htmlFor="vehicleType"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Vehicle Type
                                                    </label>
                                                    <select
                                                        id="vehicleType"
                                                        {...register('vehicleType')}
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    >
                                                        <option value="">
                                                            Select Vehicle Type
                                                        </option>
                                                        <option value="car">Car</option>
                                                        <option value="van">Van</option>
                                                    </select>
                                                </div>
                                            )}
                                            {serviceType === 'domestic' || serviceType === 'all' ? (
                                                <div className="mb-4">
                                                    <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                        Transport Mode
                                                    </label>
                                                    <div className="flex flex-col gap-2">
                                                        <div className="flex items-center">
                                                            <input
                                                                id="private_vehicle"
                                                                type="checkbox"
                                                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-3"
                                                                {...register('transportMode_road')}
                                                            />
                                                            <label
                                                                htmlFor="private_vehicle"
                                                                className="ml-2 text-sm font-medium text-gray-700"
                                                            >
                                                                Private Vehicle
                                                            </label>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <input
                                                                id="train"
                                                                type="checkbox"
                                                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-3"
                                                                {...register('transportMode_train')}
                                                            />
                                                            <label
                                                                htmlFor="train"
                                                                className="ml-2 text-sm font-medium text-gray-700"
                                                            >
                                                                Train
                                                            </label>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <input
                                                                id="air"
                                                                type="checkbox"
                                                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-3"
                                                                {...register('transportMode_air')}
                                                            />
                                                            <label
                                                                htmlFor="air"
                                                                className="ml-2 text-sm font-medium text-gray-700"
                                                            >
                                                                Air
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            ) : null}
                                            {serviceType === 'international' ||
                                            serviceType === 'all' ? (
                                                <>
                                                    <div className="mb-4">
                                                        <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                            Documentation Provided
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <div className="flex items-center">
                                                                <input
                                                                    id="docs_yes"
                                                                    type="radio"
                                                                    value="yes"
                                                                    className="w-4 h-4"
                                                                    {...register('hasInsurance')}
                                                                />
                                                                <label
                                                                    htmlFor="docs_yes"
                                                                    className="ml-2 text-sm font-medium text-gray-700"
                                                                >
                                                                    Yes
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <input
                                                                    id="docs_no"
                                                                    type="radio"
                                                                    value="no"
                                                                    className="w-4 h-4"
                                                                    {...register('hasInsurance')}
                                                                />
                                                                <label
                                                                    htmlFor="docs_no"
                                                                    className="ml-2 text-sm font-medium text-gray-700"
                                                                >
                                                                    No
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="mb-4">
                                                        <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                            IATA Approved Crate
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <div className="flex items-center">
                                                                <input
                                                                    id="iata_yes"
                                                                    type="radio"
                                                                    value="yes"
                                                                    className="w-4 h-4"
                                                                    {...register('iATA')}
                                                                />
                                                                <label
                                                                    htmlFor="iata_yes"
                                                                    className="ml-2 text-sm font-medium text-gray-700"
                                                                >
                                                                    Yes
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <input
                                                                    id="iata_no"
                                                                    type="radio"
                                                                    value="no"
                                                                    className="w-4 h-4"
                                                                    {...register('iATA')}
                                                                />
                                                                <label
                                                                    htmlFor="iata_no"
                                                                    className="ml-2 text-sm font-medium text-gray-700"
                                                                >
                                                                    No
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            ) : null}

                                            <div className="mt-6">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-Manrope font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg lg:text-xl w-full px-5 py-2.5 text-center"
                                                >
                                                    Register
                                                </button>
                                            </div>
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

export default TransportModal;

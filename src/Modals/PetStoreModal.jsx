import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { toast } from 'react-toastify';

const PetStoreModal = ({
    isOpen,
    setIsOpen,
    handleSuccess,
    setIsLoader,
    setIsOpenServiceModal,
}) => {
    const [error, setError] = useState([]);

    // Current date/time and user for tracking
    const currentDateTime = '2025-04-26 20:47:08';
    const currentUser = 'apurba2001';

    // Single form for all store registration data
    const {
        register,
        handleSubmit,
        control,
        watch,
        setValue,
        trigger,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            doctorAvailable: 'no',
        },
    });

    // Watch doctor availability to conditionally show doctor fields
    const doctorAvailable = useWatch({
        control,
        name: 'doctorAvailable',
    });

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
            const locationData = localStorage.getItem('petstoreLocation');
            let lat = 12.213; // Default coordinates
            let lng = 12.3243;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

            // Format pet products as comma-separated values
            const products = [];
            if (data.products_food) products.push('food');
            if (data.products_toys) products.push('toys');
            if (data.products_grooming) products.push('grooming');
            if (data.products_beds) products.push('beds');
            if (data.products_cages) products.push('cages');
            if (data.products_clothing) products.push('clothing');
            if (data.products_medicine) products.push('medicine');

            // Format availability times as comma-separated values
            const availabilityTimes = [];
            if (data.availability_morning) availabilityTimes.push('morning');
            if (data.availability_afternoon) availabilityTimes.push('afternoon');
            if (data.availability_evening) availabilityTimes.push('evening');
            if (data.availability_weekends) availabilityTimes.push('weekends');

            // Format store hours
            const storeHours = {
                monday: data.monday_closed
                    ? 'Closed'
                    : `${data.monday_open || '9:00'} - ${data.monday_close || '18:00'}`,
                tuesday: data.tuesday_closed
                    ? 'Closed'
                    : `${data.tuesday_open || '9:00'} - ${data.tuesday_close || '18:00'}`,
                wednesday: data.wednesday_closed
                    ? 'Closed'
                    : `${data.wednesday_open || '9:00'} - ${data.wednesday_close || '18:00'}`,
                thursday: data.thursday_closed
                    ? 'Closed'
                    : `${data.thursday_open || '9:00'} - ${data.thursday_close || '18:00'}`,
                friday: data.friday_closed
                    ? 'Closed'
                    : `${data.friday_open || '9:00'} - ${data.friday_close || '18:00'}`,
                saturday: data.saturday_closed
                    ? 'Closed'
                    : `${data.saturday_open || '9:00'} - ${data.saturday_close || '18:00'}`,
                sunday: data.sunday_closed
                    ? 'Closed'
                    : `${data.sunday_open || '10:00'} - ${data.sunday_close || '16:00'}`,
            };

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
                role: ['petstore'],

                // Store details
                storeName: data.storeName,
                registrationNumber: data.registrationNumber,
                gstNumber: data.gstNumber,
                experienceInYears: parseInt(data.yearsInBusiness) || 0,
                petProducts: products.join(','),
                doctorAvailable: data.doctorAvailable === 'yes',
                doctorName: data.doctorName || '',
                doctorPhone: data.doctorPhone || '',
                doctorAvailabilityTimes: availabilityTimes.join(','),
                storeHours: JSON.stringify(storeHours),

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
            localStorage.removeItem('petstoreLocation');
            reset();

            const data2 = JSON.parse(response.data.role);
            const uid = data2.uid;

            if (handleSuccess) {
                handleSuccess(`Pet Store registered successfully! Your Store ID is ${uid}.`);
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
                                    <h1 className="text-center font-medium text-xl lg:text-[30px] leading-[45px] text-black pb-4 lg:pb-6">
                                        Pet Store
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2 pb-4">
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            <h3 className="text-lg font-medium mb-3">
                                                Business Information
                                            </h3>

                                            {/* Store Name */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="storeName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Store Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="storeName"
                                                    type="text"
                                                    placeholder="Enter your pet store name"
                                                    {...register('storeName', {
                                                        required: 'Store name is required',
                                                    })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.storeName && (
                                                    <p className="text-red-500 text-xs mt-1">
                                                        {errors.storeName.message}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Registration Number */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="registrationNumber"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Registration Number{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="registrationNumber"
                                                    type="text"
                                                    placeholder="Enter your business registration number"
                                                    {...register('registrationNumber', {
                                                        required: 'Registration number is required',
                                                    })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.registrationNumber && (
                                                    <p className="text-red-500 text-xs mt-1">
                                                        {errors.registrationNumber.message}
                                                    </p>
                                                )}
                                            </div>

                                            {/* GST Number */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="gstNumber"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    GST Number{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="gstNumber"
                                                    type="text"
                                                    placeholder="Enter your GST number"
                                                    {...register('gstNumber', {
                                                        required: 'GST number is required',
                                                        pattern: {
                                                            value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                                                            message:
                                                                'Please enter a valid GST number',
                                                        },
                                                    })}
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                />
                                                {errors.gstNumber && (
                                                    <p className="text-red-500 text-xs mt-1">
                                                        {errors.gstNumber.message}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Years in Business */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="yearsInBusiness"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Years in Business{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <select
                                                    id="yearsInBusiness"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    {...register('yearsInBusiness', {
                                                        required: 'Years in business is required',
                                                    })}
                                                >
                                                    <option value="">
                                                        Select Years in Business
                                                    </option>
                                                    {Array.from({ length: 101 }, (_, i) => (
                                                        <option key={i} value={i}>
                                                            {i} {i === 1 ? 'year' : 'years'}
                                                        </option>
                                                    ))}
                                                </select>
                                                {errors.yearsInBusiness && (
                                                    <p className="text-red-500 text-xs mt-1">
                                                        {errors.yearsInBusiness.message}
                                                    </p>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-medium mb-3 mt-6">
                                                Contact Information
                                            </h3>

                                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                                <div className="mb-3 w-full sm:w-6/12">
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
                                                        placeholder="Enter first name"
                                                        {...register('firstName', {
                                                            required: true,
                                                        })}
                                                    />
                                                    {errors.firstName && (
                                                        <span className="text-red-500 text-xs mt-1 block">
                                                            First Name is required
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="mb-3 w-full sm:w-6/12">
                                                    <label
                                                        htmlFor="lastName"
                                                        className="block mb-2 text-sm font-medium text-[#333333]"
                                                    >
                                                        Last Name{' '}
                                                        <span className="text-red-500">*</span>
                                                    </label>
                                                    <input
                                                        id="lastName"
                                                        placeholder="Enter last name"
                                                        type="text"
                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        {...register('lastName', {
                                                            required: true,
                                                        })}
                                                    />
                                                    {errors.lastName && (
                                                        <span className="text-red-500 text-xs mt-1 block">
                                                            Last Name is required
                                                        </span>
                                                    )}
                                                </div>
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
                                                    placeholder="Enter email address"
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

                                            {/* Location selector */}
                                            <div className="mb-5">
                                                <LocationSelector
                                                    setValue={setValue}
                                                    register={register}
                                                    watch={watch}
                                                    errors={errors}
                                                    trigger={trigger}
                                                    locationType="petstoreLocation"
                                                />
                                                {!watch('exactLocationAddress') && (
                                                    <p className="text-orange-500 text-xs mt-2">
                                                        ⚠️ Please select your exact location on the
                                                        map
                                                    </p>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-medium mb-3 mt-6 border-t pt-6">
                                                Store Details
                                            </h3>

                                            {/* Pet Products */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Pet Products Available
                                                </label>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="products_food"
                                                            {...register('products_food')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="products_food"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Pet Food
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="products_toys"
                                                            {...register('products_toys')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="products_toys"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Toys
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="products_grooming"
                                                            {...register('products_grooming')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="products_grooming"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Grooming Supplies
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="products_beds"
                                                            {...register('products_beds')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="products_beds"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Beds & Furniture
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="products_cages"
                                                            {...register('products_cages')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="products_cages"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Cages & Carriers
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="products_clothing"
                                                            {...register('products_clothing')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="products_clothing"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Pet Clothing
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="checkbox"
                                                            id="products_medicine"
                                                            {...register('products_medicine')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="products_medicine"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Medicine
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Doctor Available */}
                                            <div className="mb-4">
                                                <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                    Is a Veterinary Doctor Available?
                                                </label>
                                                <div className="flex gap-4">
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="doctor_yes"
                                                            value="yes"
                                                            {...register('doctorAvailable')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="doctor_yes"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            Yes
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <input
                                                            type="radio"
                                                            id="doctor_no"
                                                            value="no"
                                                            {...register('doctorAvailable')}
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                                                        />
                                                        <label
                                                            htmlFor="doctor_no"
                                                            className="ml-2 text-sm text-gray-700"
                                                        >
                                                            No
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Doctor Details - Only if doctor is available */}
                                            {doctorAvailable === 'yes' && (
                                                <div className="bg-gray-50 p-4 rounded-lg mb-4 border border-gray-200">
                                                    <h4 className="text-md font-medium mb-3">
                                                        Doctor Details
                                                    </h4>

                                                    <div className="mb-4">
                                                        <label
                                                            htmlFor="doctorName"
                                                            className="block mb-2 text-sm font-medium text-[#333333]"
                                                        >
                                                            Doctor Name{' '}
                                                            <span className="text-red-500">*</span>
                                                        </label>
                                                        <input
                                                            id="doctorName"
                                                            type="text"
                                                            placeholder="Enter doctor's name"
                                                            {...register('doctorName', {
                                                                required:
                                                                    doctorAvailable === 'yes'
                                                                        ? 'Doctor name is required'
                                                                        : false,
                                                            })}
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        />
                                                        {errors.doctorName && (
                                                            <p className="text-red-500 text-xs mt-1">
                                                                {errors.doctorName.message}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="mb-4">
                                                        <label
                                                            htmlFor="doctorPhone"
                                                            className="block mb-2 text-sm font-medium text-[#333333]"
                                                        >
                                                            Doctor Phone Number{' '}
                                                            <span className="text-red-500">*</span>
                                                        </label>
                                                        <input
                                                            id="doctorPhone"
                                                            type="text"
                                                            placeholder="Enter doctor's phone number"
                                                            {...register('doctorPhone', {
                                                                required:
                                                                    doctorAvailable === 'yes'
                                                                        ? 'Doctor phone is required'
                                                                        : false,
                                                            })}
                                                            className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                        />
                                                        {errors.doctorPhone && (
                                                            <p className="text-red-500 text-xs mt-1">
                                                                {errors.doctorPhone.message}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="mb-0">
                                                        <label className="block mb-2 text-sm font-medium text-[#333333]">
                                                            When is the Doctor Available?
                                                        </label>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            <div className="flex items-center">
                                                                <input
                                                                    type="checkbox"
                                                                    id="availability_morning"
                                                                    {...register(
                                                                        'availability_morning'
                                                                    )}
                                                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                                />
                                                                <label
                                                                    htmlFor="availability_morning"
                                                                    className="ml-2 text-sm text-gray-700"
                                                                >
                                                                    Morning (9 AM - 12 PM)
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <input
                                                                    type="checkbox"
                                                                    id="availability_afternoon"
                                                                    {...register(
                                                                        'availability_afternoon'
                                                                    )}
                                                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                                />
                                                                <label
                                                                    htmlFor="availability_afternoon"
                                                                    className="ml-2 text-sm text-gray-700"
                                                                >
                                                                    Afternoon (12 PM - 4 PM)
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <input
                                                                    type="checkbox"
                                                                    id="availability_evening"
                                                                    {...register(
                                                                        'availability_evening'
                                                                    )}
                                                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                                />
                                                                <label
                                                                    htmlFor="availability_evening"
                                                                    className="ml-2 text-sm text-gray-700"
                                                                >
                                                                    Evening (4 PM - 8 PM)
                                                                </label>
                                                            </div>
                                                            <div className="flex items-center">
                                                                <input
                                                                    type="checkbox"
                                                                    id="availability_weekends"
                                                                    {...register(
                                                                        'availability_weekends'
                                                                    )}
                                                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                                />
                                                                <label
                                                                    htmlFor="availability_weekends"
                                                                    className="ml-2 text-sm text-gray-700"
                                                                >
                                                                    Weekends Only
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Store Hours - With separate fields for each day */}
                                            <div className="mb-6 bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                                                <h4 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2">
                                                    Store Hours
                                                </h4>

                                                <div className="space-y-3">
                                                    {/* Monday */}
                                                    <div className="bg-white p-3.5 border border-gray-200 rounded-md hover:border-gray-300 transition-colors">
                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                                            <div className="w-full sm:w-1/4 lg:w-1/5">
                                                                <label className="font-medium text-sm text-gray-800">
                                                                    Monday
                                                                </label>
                                                            </div>
                                                            <div className="w-full sm:w-3/4 lg:w-4/5 flex flex-wrap items-center gap-y-2">
                                                                <div className="flex items-center mr-auto">
                                                                    <input
                                                                        type="checkbox"
                                                                        id="monday_closed"
                                                                        {...register(
                                                                            'monday_closed'
                                                                        )}
                                                                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
                                                                    />
                                                                    <label
                                                                        htmlFor="monday_closed"
                                                                        className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                                                                    >
                                                                        Closed
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                                                    <input
                                                                        type="time"
                                                                        id="monday_open"
                                                                        {...register('monday_open')}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="09:00"
                                                                    />
                                                                    <span className="mx-1 text-gray-500 whitespace-nowrap">
                                                                        to
                                                                    </span>
                                                                    <input
                                                                        type="time"
                                                                        id="monday_close"
                                                                        {...register(
                                                                            'monday_close'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="18:00"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Tuesday */}
                                                    <div className="bg-white p-3.5 border border-gray-200 rounded-md hover:border-gray-300 transition-colors">
                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                                            <div className="w-full sm:w-1/4 lg:w-1/5">
                                                                <label className="font-medium text-sm text-gray-800">
                                                                    Tuesday
                                                                </label>
                                                            </div>
                                                            <div className="w-full sm:w-3/4 lg:w-4/5 flex flex-wrap items-center gap-y-2">
                                                                <div className="flex items-center mr-auto">
                                                                    <input
                                                                        type="checkbox"
                                                                        id="tuesday_closed"
                                                                        {...register(
                                                                            'tuesday_closed'
                                                                        )}
                                                                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
                                                                    />
                                                                    <label
                                                                        htmlFor="tuesday_closed"
                                                                        className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                                                                    >
                                                                        Closed
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                                                    <input
                                                                        type="time"
                                                                        id="tuesday_open"
                                                                        {...register(
                                                                            'tuesday_open'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="09:00"
                                                                    />
                                                                    <span className="mx-1 text-gray-500 whitespace-nowrap">
                                                                        to
                                                                    </span>
                                                                    <input
                                                                        type="time"
                                                                        id="tuesday_close"
                                                                        {...register(
                                                                            'tuesday_close'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="18:00"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Wednesday */}
                                                    <div className="bg-white p-3.5 border border-gray-200 rounded-md hover:border-gray-300 transition-colors">
                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                                            <div className="w-full sm:w-1/4 lg:w-1/5">
                                                                <label className="font-medium text-sm text-gray-800">
                                                                    Wednesday
                                                                </label>
                                                            </div>
                                                            <div className="w-full sm:w-3/4 lg:w-4/5 flex flex-wrap items-center gap-y-2">
                                                                <div className="flex items-center mr-auto">
                                                                    <input
                                                                        type="checkbox"
                                                                        id="wednesday_closed"
                                                                        {...register(
                                                                            'wednesday_closed'
                                                                        )}
                                                                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
                                                                    />
                                                                    <label
                                                                        htmlFor="wednesday_closed"
                                                                        className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                                                                    >
                                                                        Closed
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                                                    <input
                                                                        type="time"
                                                                        id="wednesday_open"
                                                                        {...register(
                                                                            'wednesday_open'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="09:00"
                                                                    />
                                                                    <span className="mx-1 text-gray-500 whitespace-nowrap">
                                                                        to
                                                                    </span>
                                                                    <input
                                                                        type="time"
                                                                        id="wednesday_close"
                                                                        {...register(
                                                                            'wednesday_close'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="18:00"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Thursday */}
                                                    <div className="bg-white p-3.5 border border-gray-200 rounded-md hover:border-gray-300 transition-colors">
                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                                            <div className="w-full sm:w-1/4 lg:w-1/5">
                                                                <label className="font-medium text-sm text-gray-800">
                                                                    Thursday
                                                                </label>
                                                            </div>
                                                            <div className="w-full sm:w-3/4 lg:w-4/5 flex flex-wrap items-center gap-y-2">
                                                                <div className="flex items-center mr-auto">
                                                                    <input
                                                                        type="checkbox"
                                                                        id="thursday_closed"
                                                                        {...register(
                                                                            'thursday_closed'
                                                                        )}
                                                                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
                                                                    />
                                                                    <label
                                                                        htmlFor="thursday_closed"
                                                                        className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                                                                    >
                                                                        Closed
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                                                    <input
                                                                        type="time"
                                                                        id="thursday_open"
                                                                        {...register(
                                                                            'thursday_open'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="09:00"
                                                                    />
                                                                    <span className="mx-1 text-gray-500 whitespace-nowrap">
                                                                        to
                                                                    </span>
                                                                    <input
                                                                        type="time"
                                                                        id="thursday_close"
                                                                        {...register(
                                                                            'thursday_close'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="18:00"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Friday */}
                                                    <div className="bg-white p-3.5 border border-gray-200 rounded-md hover:border-gray-300 transition-colors">
                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                                            <div className="w-full sm:w-1/4 lg:w-1/5">
                                                                <label className="font-medium text-sm text-gray-800">
                                                                    Friday
                                                                </label>
                                                            </div>
                                                            <div className="w-full sm:w-3/4 lg:w-4/5 flex flex-wrap items-center gap-y-2">
                                                                <div className="flex items-center mr-auto">
                                                                    <input
                                                                        type="checkbox"
                                                                        id="friday_closed"
                                                                        {...register(
                                                                            'friday_closed'
                                                                        )}
                                                                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
                                                                    />
                                                                    <label
                                                                        htmlFor="friday_closed"
                                                                        className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                                                                    >
                                                                        Closed
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                                                    <input
                                                                        type="time"
                                                                        id="friday_open"
                                                                        {...register('friday_open')}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="09:00"
                                                                    />
                                                                    <span className="mx-1 text-gray-500 whitespace-nowrap">
                                                                        to
                                                                    </span>
                                                                    <input
                                                                        type="time"
                                                                        id="friday_close"
                                                                        {...register(
                                                                            'friday_close'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="18:00"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Saturday */}
                                                    <div className="bg-white p-3.5 border border-gray-200 rounded-md hover:border-gray-300 transition-colors">
                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                                            <div className="w-full sm:w-1/4 lg:w-1/5">
                                                                <label className="font-medium text-sm text-gray-800">
                                                                    Saturday
                                                                </label>
                                                            </div>
                                                            <div className="w-full sm:w-3/4 lg:w-4/5 flex flex-wrap items-center gap-y-2">
                                                                <div className="flex items-center mr-auto">
                                                                    <input
                                                                        type="checkbox"
                                                                        id="saturday_closed"
                                                                        {...register(
                                                                            'saturday_closed'
                                                                        )}
                                                                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
                                                                    />
                                                                    <label
                                                                        htmlFor="saturday_closed"
                                                                        className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                                                                    >
                                                                        Closed
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                                                    <input
                                                                        type="time"
                                                                        id="saturday_open"
                                                                        {...register(
                                                                            'saturday_open'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="09:00"
                                                                    />
                                                                    <span className="mx-1 text-gray-500 whitespace-nowrap">
                                                                        to
                                                                    </span>
                                                                    <input
                                                                        type="time"
                                                                        id="saturday_close"
                                                                        {...register(
                                                                            'saturday_close'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="18:00"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Sunday */}
                                                    <div className="bg-white p-3.5 border border-gray-200 rounded-md hover:border-gray-300 transition-colors">
                                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                                                            <div className="w-full sm:w-1/4 lg:w-1/5">
                                                                <label className="font-medium text-sm text-gray-800">
                                                                    Sunday
                                                                </label>
                                                            </div>
                                                            <div className="w-full sm:w-3/4 lg:w-4/5 flex flex-wrap items-center gap-y-2">
                                                                <div className="flex items-center mr-auto">
                                                                    <input
                                                                        type="checkbox"
                                                                        id="sunday_closed"
                                                                        {...register(
                                                                            'sunday_closed'
                                                                        )}
                                                                        className="w-4 h-4 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2"
                                                                    />
                                                                    <label
                                                                        htmlFor="sunday_closed"
                                                                        className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                                                                    >
                                                                        Closed
                                                                    </label>
                                                                </div>
                                                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                                                    <input
                                                                        type="time"
                                                                        id="sunday_open"
                                                                        {...register('sunday_open')}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="10:00"
                                                                    />
                                                                    <span className="mx-1 text-gray-500 whitespace-nowrap">
                                                                        to
                                                                    </span>
                                                                    <input
                                                                        type="time"
                                                                        id="sunday_close"
                                                                        {...register(
                                                                            'sunday_close'
                                                                        )}
                                                                        className="w-[130px] text-sm text-gray-700 border border-gray-300 rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                                        defaultValue="16:00"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Helpful tip */}
                                                <div className="mt-4 flex items-start p-3 bg-blue-50 border border-blue-100 rounded-md text-xs text-blue-800">
                                                    <svg
                                                        className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0 mt-0.5"
                                                        fill="currentColor"
                                                        viewBox="0 0 20 20"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                                            clipRule="evenodd"
                                                        ></path>
                                                    </svg>
                                                    <span>
                                                        Tip: Check the "Closed" box for days when
                                                        the store is not open.
                                                    </span>
                                                </div>
                                            </div>
                                            {/* Submit button */}
                                            <div className="flex justify-center mt-8 mb-2">
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-medium hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-md sm:text-lg px-8 py-2.5 w-full  text-center"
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

export default PetStoreModal;

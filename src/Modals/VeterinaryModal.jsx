import { Modal } from 'flowbite-react';
import React, { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { LoginImg } from '../assets/images/images.jsx';
import { IoArrowBackOutline } from '../assets/icons/index.jsx';
import axios from 'axios';
import LocationSelector from '../components/LocationSelector/LocationSelector.jsx';
import { showRegistrationSuccessToast, showErrorToast } from '../utils/toast.js';

const VeterinaryModal = ({
    isOpen,
    setIsOpen,
    handleSuccess,
    setIsLoader,
    setIsOpenServiceModal,
}) => {
    const [error, setError] = useState([]);
    const [consultationType, setConsultationType] = useState('both');
    const currentDate = new Date().toISOString().split('T')[0]; // Get current date in YYYY-MM-DD format

    // Days of the week for consultation schedule
    const daysOfWeek = [
        { id: 'monday', label: 'Monday' },
        { id: 'tuesday', label: 'Tuesday' },
        { id: 'wednesday', label: 'Wednesday' },
        { id: 'thursday', label: 'Thursday' },
        { id: 'friday', label: 'Friday' },
        { id: 'saturday', label: 'Saturday' },
        { id: 'sunday', label: 'Sunday' },
    ];

    // Specialization options
    const specializations = [
        { id: 'orthopedic', label: 'Orthopedic' },
        { id: 'heart', label: 'Heart' },
        { id: 'surgeon', label: 'Surgeon' },
        { id: 'gastro', label: 'Gastro' },
        { id: 'general', label: 'General' },
        { id: 'gyno', label: 'Gyno' },
        { id: 'allOfAbove', label: 'All of the above' },
    ];

    // Form for registration
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        trigger,
        control,
        formState: { errors },
    } = useForm({
        defaultValues: {
            consultationHoursOnline: daysOfWeek.reduce((acc, day) => {
                acc[day.id] = { available: true, startTime: '09:00', endTime: '17:00' };
                return acc;
            }, {}),
            consultationHoursOffline: daysOfWeek.reduce((acc, day) => {
                acc[day.id] = { available: true, startTime: '09:00', endTime: '17:00' };
                return acc;
            }, {}),
            specializations: specializations.reduce((acc, spec) => {
                acc[spec.id] = false;
                return acc;
            }, {}),
        },
    });

    // Handle registration submission
    const onSubmit = async (data) => {
        // Check if location is selected
        if (!data.exactLocationAddress) {
            trigger('exactLocationAddress'); // Trigger validation to show error message
            return;
        }

        setIsLoader && setIsLoader(true);
        try {
            // Get location data from localStorage
            const locationData = localStorage.getItem('vetLocation');
            let lat = 12.213; // Default coordinates
            let lng = 12.3243;

            if (locationData) {
                const parsedData = JSON.parse(locationData);
                lat = parsedData.lat;
                lng = parsedData.lng;
            }

            // Get selected specializations
            const selectedSpecializations = Object.keys(data.specializations).filter(
                (key) => data.specializations[key]
            );

            // Format data for API
            const requestData = {
                doctorName: data.doctorName,
                clinicName: data.clinicName,
                mobile: data.mobile,
                email: data.email,
                degree: data.degree,
                registrationNumber: data.registrationNumber || '',
                specializations: selectedSpecializations,
                consultationType: consultationType,
                consultationHoursOnline:
                    consultationType === 'online' || consultationType === 'both'
                        ? data.consultationHoursOnline
                        : null,
                consultationHoursOffline:
                    consultationType === 'offline' || consultationType === 'both'
                        ? data.consultationHoursOffline
                        : null,
                exactLocation: data.exactLocationAddress,
                lat,
                lng,
                role: ['veterinary'],
                address: data.address,
                pincode: data.pincode,
                city: data.city,
                state: data.state,
            };

            const response = await axios.post(
                'https://ufggygtfm4.execute-api.ap-south-1.amazonaws.com/dev/register',
                JSON.stringify(requestData),
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            // Clear location data
            localStorage.removeItem('vetLocation');
            setIsOpen(false);
            
            // Show custom success toast
            showRegistrationSuccessToast('Veterinary service provider');
            
            // Also call handleSuccess for any additional logic
            handleSuccess && handleSuccess(`Veterinary service provider registered successfully!`);
        } catch (error) {
            showErrorToast(error.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            setIsLoader && setIsLoader(false);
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
                                        Veterinary
                                    </h1>
                                    <div className="overflow-y-auto max-h-[70vh] pr-2">
                                        <form onSubmit={handleSubmit(onSubmit)}>
                                            <h3 className="text-lg font-medium mb-3">
                                                Professional Details
                                            </h3>

                                            {/* Doctor's Name */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="doctorName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Doctor's Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="doctorName"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter doctor's name"
                                                    {...register('doctorName', {
                                                        required: "Doctor's name is required",
                                                    })}
                                                />
                                                {errors.doctorName && (
                                                    <span className="text-red-500">
                                                        {errors.doctorName.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Clinic/Hospital Name */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="clinicName"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Clinic/Hospital Name{' '}
                                                    <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="clinicName"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter clinic/hospital name"
                                                    {...register('clinicName', {
                                                        required:
                                                            'Clinic/Hospital name is required',
                                                    })}
                                                />
                                                {errors.clinicName && (
                                                    <span className="text-red-500">
                                                        {errors.clinicName.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Phone Number */}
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

                                            {/* Email Address */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="email"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Email Address
                                                </label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your email address"
                                                    {...register('email', {
                                                        pattern: {
                                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                            message:
                                                                'Please enter a valid email address',
                                                        },
                                                    })}
                                                />
                                                {errors.email && (
                                                    <span className="text-red-500">
                                                        {errors.email.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Degree */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="degree"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Degree <span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                    id="degree"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter your degree"
                                                    {...register('degree', {
                                                        required: 'Degree is required',
                                                    })}
                                                />
                                                {errors.degree && (
                                                    <span className="text-red-500">
                                                        {errors.degree.message}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Registration/License Number - now optional */}
                                            <div className="mb-4">
                                                <label
                                                    htmlFor="registrationNumber"
                                                    className="block mb-2 text-sm font-medium text-[#333333]"
                                                >
                                                    Registration/License Number{' '}
                                                    <span className="text-gray-500 text-xs font-normal">
                                                        (optional)
                                                    </span>
                                                </label>
                                                <input
                                                    id="registrationNumber"
                                                    type="text"
                                                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                                                    placeholder="Enter registration/license number"
                                                    {...register('registrationNumber')}
                                                />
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
                                                storageKey="vetLocation"
                                            />

                                            {/* Specialization - Improved UI */}
                                            <div className="mb-4 mt-6">
                                                <h3 className="text-lg font-medium mb-3">
                                                    Specialization (if any)
                                                </h3>
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                    {specializations.map((spec) => (
                                                        <div
                                                            key={spec.id}
                                                            className="flex items-center bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                id={`spec-${spec.id}`}
                                                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-3"
                                                                {...register(
                                                                    `specializations.${spec.id}`
                                                                )}
                                                            />
                                                            <label
                                                                htmlFor={`spec-${spec.id}`}
                                                                className="ml-1 text-sm font-medium text-gray-700 cursor-pointer w-full"
                                                            >
                                                                {spec.label}
                                                            </label>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Consultation Type - Improved UI */}
                                            <div className="mb-4 mt-6">
                                                <h3 className="text-lg font-medium mb-3">
                                                    Consultation Type
                                                </h3>
                                                <div className="grid grid-cols-3 gap-3">
                                                    <div
                                                        className={`flex items-center border rounded-lg p-3 cursor-pointer transition-colors ${
                                                            consultationType === 'online'
                                                                ? 'bg-blue-50 border-blue-300'
                                                                : 'bg-white border-gray-200 hover:bg-gray-50'
                                                        }`}
                                                        onClick={() =>
                                                            setConsultationType('online')
                                                        }
                                                    >
                                                        <input
                                                            type="radio"
                                                            id="consultation-online"
                                                            name="consultationType"
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                                                            checked={consultationType === 'online'}
                                                            onChange={() =>
                                                                setConsultationType('online')
                                                            }
                                                        />
                                                        <label
                                                            htmlFor="consultation-online"
                                                            className="ml-2 text-sm font-medium text-gray-700 cursor-pointer w-full"
                                                        >
                                                            Online
                                                        </label>
                                                    </div>
                                                    <div
                                                        className={`flex items-center border rounded-lg p-3 cursor-pointer transition-colors ${
                                                            consultationType === 'offline'
                                                                ? 'bg-blue-50 border-blue-300'
                                                                : 'bg-white border-gray-200 hover:bg-gray-50'
                                                        }`}
                                                        onClick={() =>
                                                            setConsultationType('offline')
                                                        }
                                                    >
                                                        <input
                                                            type="radio"
                                                            id="consultation-offline"
                                                            name="consultationType"
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                                                            checked={consultationType === 'offline'}
                                                            onChange={() =>
                                                                setConsultationType('offline')
                                                            }
                                                        />
                                                        <label
                                                            htmlFor="consultation-offline"
                                                            className="ml-2 text-sm font-medium text-gray-700 cursor-pointer w-full"
                                                        >
                                                            Offline
                                                        </label>
                                                    </div>
                                                    <div
                                                        className={`flex items-center border rounded-lg p-3 cursor-pointer transition-colors ${
                                                            consultationType === 'both'
                                                                ? 'bg-blue-50 border-blue-300'
                                                                : 'bg-white border-gray-200 hover:bg-gray-50'
                                                        }`}
                                                        onClick={() => setConsultationType('both')}
                                                    >
                                                        <input
                                                            type="radio"
                                                            id="consultation-both"
                                                            name="consultationType"
                                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                                                            checked={consultationType === 'both'}
                                                            onChange={() =>
                                                                setConsultationType('both')
                                                            }
                                                        />
                                                        <label
                                                            htmlFor="consultation-both"
                                                            className="ml-2 text-sm font-medium text-gray-700 cursor-pointer w-full"
                                                        >
                                                            Both
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Consultation Hours Online - conditional display */}
                                            {(consultationType === 'online' ||
                                                consultationType === 'both') && (
                                                <div className="mt-6 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                                    <h3 className="text-lg font-medium mb-3">
                                                        Online Consultation Hours
                                                    </h3>
                                                    {daysOfWeek.map((day) => (
                                                        <div
                                                            key={day.id}
                                                            className="mb-4 pb-3 border-b border-gray-200 last:border-0"
                                                        >
                                                            <div className="flex justify-between items-center mb-2">
                                                                <label
                                                                    htmlFor={`online-${day.id}-available`}
                                                                    className="text-sm font-medium text-[#333333]"
                                                                >
                                                                    {day.label}
                                                                </label>
                                                                <div className="flex items-center">
                                                                    <span className="mr-2 text-sm text-gray-500">
                                                                        {watch(
                                                                            `consultationHoursOnline.${day.id}.available`
                                                                        )
                                                                            ? 'Available'
                                                                            : 'Unavailable'}
                                                                    </span>
                                                                    <label className="relative inline-flex items-center cursor-pointer">
                                                                        <input
                                                                            type="checkbox"
                                                                            id={`online-${day.id}-available`}
                                                                            className="sr-only peer"
                                                                            defaultChecked={true}
                                                                            {...register(
                                                                                `consultationHoursOnline.${day.id}.available`
                                                                            )}
                                                                        />
                                                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                                                                    </label>
                                                                </div>
                                                            </div>
                                                            <div className="flex gap-4">
                                                                <div className="w-1/2">
                                                                    <label className="block mb-1 text-xs text-gray-500">
                                                                        Start Time
                                                                    </label>
                                                                    <input
                                                                        type="time"
                                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                        defaultValue="09:00"
                                                                        disabled={
                                                                            !watch(
                                                                                `consultationHoursOnline.${day.id}.available`
                                                                            )
                                                                        }
                                                                        {...register(
                                                                            `consultationHoursOnline.${day.id}.startTime`
                                                                        )}
                                                                    />
                                                                </div>
                                                                <div className="w-1/2">
                                                                    <label className="block mb-1 text-xs text-gray-500">
                                                                        End Time
                                                                    </label>
                                                                    <input
                                                                        type="time"
                                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                        defaultValue="17:00"
                                                                        disabled={
                                                                            !watch(
                                                                                `consultationHoursOnline.${day.id}.available`
                                                                            )
                                                                        }
                                                                        {...register(
                                                                            `consultationHoursOnline.${day.id}.endTime`
                                                                        )}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {/* Consultation Hours Offline - conditional display */}
                                            {(consultationType === 'offline' ||
                                                consultationType === 'both') && (
                                                <div className="mt-6 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                                    <h3 className="text-lg font-medium mb-3">
                                                        Offline Consultation Hours
                                                    </h3>
                                                    {daysOfWeek.map((day) => (
                                                        <div
                                                            key={day.id}
                                                            className="mb-4 pb-3 border-b border-gray-200 last:border-0"
                                                        >
                                                            <div className="flex justify-between items-center mb-2">
                                                                <label
                                                                    htmlFor={`offline-${day.id}-available`}
                                                                    className="text-sm font-medium text-[#333333]"
                                                                >
                                                                    {day.label}
                                                                </label>
                                                                <div className="flex items-center">
                                                                    <span className="mr-2 text-sm text-gray-500">
                                                                        {watch(
                                                                            `consultationHoursOffline.${day.id}.available`
                                                                        )
                                                                            ? 'Available'
                                                                            : 'Unavailable'}
                                                                    </span>
                                                                    <label className="relative inline-flex items-center cursor-pointer">
                                                                        <input
                                                                            type="checkbox"
                                                                            id={`offline-${day.id}-available`}
                                                                            className="sr-only peer"
                                                                            defaultChecked={true}
                                                                            {...register(
                                                                                `consultationHoursOffline.${day.id}.available`
                                                                            )}
                                                                        />
                                                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                                                                    </label>
                                                                </div>
                                                            </div>
                                                            <div className="flex gap-4">
                                                                <div className="w-1/2">
                                                                    <label className="block mb-1 text-xs text-gray-500">
                                                                        Start Time
                                                                    </label>
                                                                    <input
                                                                        type="time"
                                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                        defaultValue="09:00"
                                                                        disabled={
                                                                            !watch(
                                                                                `consultationHoursOffline.${day.id}.available`
                                                                            )
                                                                        }
                                                                        {...register(
                                                                            `consultationHoursOffline.${day.id}.startTime`
                                                                        )}
                                                                    />
                                                                </div>
                                                                <div className="w-1/2">
                                                                    <label className="block mb-1 text-xs text-gray-500">
                                                                        End Time
                                                                    </label>
                                                                    <input
                                                                        type="time"
                                                                        className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg block w-full py-3 px-3"
                                                                        defaultValue="17:00"
                                                                        disabled={
                                                                            !watch(
                                                                                `consultationHoursOffline.${day.id}.available`
                                                                            )
                                                                        }
                                                                        {...register(
                                                                            `consultationHoursOffline.${day.id}.endTime`
                                                                        )}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="mt-6">
                                                {!watch('exactLocationAddress') && (
                                                    <p className="text-orange-500 text-sm mb-2">
                                                        ⚠️ Please select your exact location on the
                                                        map before continuing
                                                    </p>
                                                )}
                                                <button
                                                    type="submit"
                                                    className="text-white bg-[#58b9d0] font-medium mb-2 hover:bg-black focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg text-xl w-full px-5 py-2.5 text-center transition-colors"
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

export default VeterinaryModal;
